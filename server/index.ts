// 最小的 HTTP 服务：只用 node:http，不装 Express。
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { db, hashPassword, seedIfEmpty, verifyPassword } from './db.ts'
import { signToken, verifyToken } from './auth.ts'
import { aiEnabled, assessLevel, chat, greetingFor, personaFor, review, type ChatMessage } from './ai.ts'

const PORT = 8787

seedIfEmpty()

function send(res: ServerResponse, status: number, data: unknown): void {
  const body = JSON.stringify(data)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
  })
  res.end(body)
}

async function readJson(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = []
  for await (const chunk of req) chunks.push(chunk as Buffer)
  const raw = Buffer.concat(chunks).toString('utf8')
  if (!raw) return {}
  try {
    return JSON.parse(raw) as Record<string, unknown>
  } catch {
    return {}
  }
}

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '')

type PartnerRow = { name: string; level: string; tags: string; color: string }

const LEVEL_RANK: Record<string, number> = { A2: 1, B1: 2, B2: 3 }

function matchPartners(mode: string, myTags: string[], myLevel: string) {
  const rows = db.prepare('SELECT name, level, tags, color FROM partners').all() as PartnerRow[]
  const scored = rows.map((r) => {
    const tags = r.tags.split(',').filter(Boolean)
    const shared = tags.filter((t) => myTags.includes(t))
    const diff = tags.filter((t) => !myTags.includes(t))
    return { name: r.name, level: r.level, color: r.color, tags, shared, diff }
  })

  const list = scored.filter((p) => {
    if (mode === 'chill') return p.shared.length > 0
    // 进阶：标签没交集，或者等级比我高
    return p.diff.length > 0
      ? p.diff.length === p.tags.length || (LEVEL_RANK[p.level] ?? 0) > (LEVEL_RANK[myLevel] ?? 0)
      : (LEVEL_RANK[p.level] ?? 0) > (LEVEL_RANK[myLevel] ?? 0)
  })

  return list
}

const PAGE_SIZE = 4

/** 当前在某个模式里的真人（自己要能出现在别人的列表里，但不出现在自己的列表里） */
function realPartners(mode: string, me: string, myTags: string[], myLevel: string, myTopic: string) {
  const now = Date.now()
  const seen = new Map<string, { account: string; level: string; topic: string | null }>()
  for (const p of online.values()) {
    if (now - p.lastSeen > PRESENCE_TTL) continue
    if (p.mode !== mode) continue
    if (p.account === me) continue
    seen.set(p.account, { account: p.account, level: p.level, topic: p.topic })
  }

  const list = [...seen.values()].map((u) => {
    const row = db.prepare('SELECT tags FROM users WHERE account = ?').get(u.account) as
      | { tags: string }
      | undefined
    const tags = (row?.tags ?? '').split(',').filter(Boolean)
    const shared = tags.filter((t) => myTags.includes(t))
    const diff = tags.filter((t) => !myTags.includes(t))
    return {
      name: u.account,
      level: u.level,
      color: '#12b3a6',
      tags,
      shared,
      diff,
      online: true,
      topic: u.topic ?? '',
      sameTopic: Boolean(myTopic && u.topic === myTopic),
    }
  })

  // 同话题的人排在前面
  return list.sort((a, b) => Number(b.sameTopic) - Number(a.sameTopic))
}

/* ---------------- 房间与信令（只存在内存里，进程重启就清空） ---------------- */

type Member = { clientId: string; account: string }

type SignalMessage = { seq: number; from: string; kind: string; data: unknown }

type Room = {
  id: string
  partner: string
  mode: string
  topic: string
  tags: string[]
  host: Member
  guest: Member | null
  createdAt: number
  startedAt: number | null
  seq: number
  messages: SignalMessage[]
  recorded: boolean
}

const rooms = new Map<string, Room>()

function newRoomId(): string {
  let id = ''
  do {
    id = Math.random().toString(36).slice(2, 8).toUpperCase()
  } while (rooms.has(id))
  return id
}

function publicRoom(room: Room) {
  return {
    id: room.id,
    partner: room.partner,
    mode: room.mode,
    topic: room.topic,
    tags: room.tags,
    host: { account: room.host.account },
    guest: room.guest ? { account: room.guest.account } : null,
    startedAt: room.startedAt,
  }
}

/** 有人在房间结束练习时，服务端一次性给双方各写一条（不再依赖两边各自的页面） */
function recordSession(room: Room): void {
  if (room.recorded || !room.guest || !room.startedAt) return
  const minutes = Math.floor((Date.now() - room.startedAt) / 60000)
  if (minutes < 1) return // 不足 1 分钟不记
  room.recorded = true

  const tagsOf = (account: string): string => {
    const row = db.prepare('SELECT tags FROM users WHERE account = ?').get(account) as
      | { tags: string }
      | undefined
    return row?.tags ?? ''
  }
  const insert = db.prepare(
    'INSERT INTO practices (user_account, partner_name, minutes, created_at, mode, partner_tags) VALUES (?, ?, ?, ?, ?, ?)',
  )
  const now = Date.now()
  insert.run(room.host.account, room.guest.account, minutes, now, room.mode, tagsOf(room.guest.account))
  insert.run(room.guest.account, room.host.account, minutes, now, room.mode, tagsOf(room.host.account))
}

/** 防止内存里堆死房间：超过 2 小时没人管的直接清掉 */
function pruneRooms(): void {
  const limit = 2 * 60 * 60 * 1000
  const now = Date.now()
  for (const [id, room] of rooms) {
    if (now - room.createdAt > limit) {
      endRoomRow(id)
      rooms.delete(id)
    }
  }
}

/** 好友/资料页共用的用户小卡片 */
function userCard(
  account: string,
): { account: string; level: string; tags: string[]; sessions: number; minutes: number } | null {
  const row = db.prepare('SELECT account, level, tags FROM users WHERE account = ?').get(account) as
    | { account: string; level: string; tags: string }
    | undefined
  if (!row) return null
  const stats = db
    .prepare('SELECT COUNT(*) AS c, COALESCE(SUM(minutes), 0) AS m FROM practices WHERE user_account = ?')
    .get(account) as { c: number; m: number }
  return {
    account: row.account,
    level: row.level,
    tags: row.tags.split(',').filter(Boolean),
    sessions: stats.c,
    minutes: stats.m,
  }
}

/* ---------------- AI 练习会话 ---------------- */
type AiSession = {
  id: string
  account: string
  topic: string
  mode: string
  personaName: string
  messages: ChatMessage[]
  createdAt: number
}

const aiSessions = new Map<string, AiSession>()

function pruneAiSessions(): void {
  const limit = 2 * 60 * 60 * 1000
  const now = Date.now()
  for (const [id, session] of aiSessions) {
    if (now - session.createdAt > limit) aiSessions.delete(id)
  }
}

/* ---------------- 真人排队（随机匹配） ---------------- */

type Waiter = { account: string; clientId: string; lastSeen: number }

const WAIT_TTL = 15000
const waitingByMode = new Map<string, Waiter[]>()
const pendingRoom = new Map<string, string>()

function freshWaiters(mode: string): Waiter[] {
  const now = Date.now()
  return (waitingByMode.get(mode) ?? []).filter((w) => now - w.lastSeen < WAIT_TTL)
}

/* ---------------- 在线状态与邀请 ---------------- */

type Presence = { account: string; level: string; mode: string | null; topic: string | null; lastSeen: number }

type Invite = {
  id: string
  fromAccount: string
  fromClientId: string
  toAccount: string
  roomId: string
  createdAt: number
}

const PRESENCE_TTL = 12000
const online = new Map<string, Presence>()
const invites = new Map<string, Invite>()

function newInviteId(): string {
  let id = ''
  do {
    id = Math.random().toString(36).slice(2, 8).toUpperCase()
  } while (invites.has(id))
  return id
}

/** 在线列表 = 最近 12 秒内有过心跳、且不是我自己 */
function onlineOthers(myAccount: string): { account: string; level: string }[] {
  const now = Date.now()
  const seen = new Map<string, { account: string; level: string }>()
  for (const [clientId, p] of online) {
    if (now - p.lastSeen > PRESENCE_TTL) {
      online.delete(clientId)
      continue
    }
    if (p.account === myAccount) continue
    seen.set(p.account, { account: p.account, level: p.level })
  }
  return [...seen.values()]
}

/** 房间元数据落库：进程重启后房号还能认，信令本来就有重连机制 */
function saveRoomRow(room: Room): void {
  db.prepare(
    `INSERT INTO rooms (id, host_account, guest_account, host_client, guest_client, mode, topic, created_at, ended_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL)
     ON CONFLICT(id) DO UPDATE SET
       guest_account = excluded.guest_account,
       host_client   = excluded.host_client,
       guest_client  = excluded.guest_client`,
  ).run(
    room.id,
    room.host.account,
    room.guest?.account ?? null,
    room.host.clientId,
    room.guest?.clientId ?? '',
    room.mode,
    room.topic,
    room.createdAt,
  )
}

function endRoomRow(id: string): void {
  db.prepare('UPDATE rooms SET ended_at = ? WHERE id = ? AND ended_at IS NULL').run(Date.now(), id)
}

function loadOpenRooms(): void {
  const rows = db
    .prepare(
      `SELECT id, host_account, guest_account, host_client, guest_client, mode, topic, created_at FROM rooms
       WHERE ended_at IS NULL AND created_at > ? ORDER BY created_at DESC LIMIT 50`,
    )
    .all(Date.now() - 2 * 60 * 60 * 1000) as {
    id: string
    host_account: string
    guest_account: string | null
    host_client: string
    guest_client: string
    mode: string
    topic: string
    created_at: number
  }[]

  for (const row of rows) {
    if (rooms.has(row.id)) continue
    rooms.set(row.id, {
      id: row.id,
      partner: '待加入',
      mode: row.mode === 'stretch' ? 'stretch' : 'chill',
      topic: row.topic,
      tags: [],
      host: { clientId: row.host_client, account: row.host_account },
      guest: row.guest_account ? { clientId: row.guest_client, account: row.guest_account } : null,
      createdAt: row.created_at,
      startedAt: null,
      seq: 0,
      messages: [],
      recorded: false,
    })
  }
  if (rows.length) console.log(`恢复 ${rows.length} 个未结束的房间`)
}

/** 生产模式用：把 dist/ 里的文件按路径返回，找不到就回 index.html */
const DIST_DIR = join(process.cwd(), 'dist')
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

async function serveStatic(pathname: string, res: ServerResponse): Promise<boolean> {
  if (!existsSync(DIST_DIR)) return false

  const clean = decodeURIComponent(pathname).replace(/\.\./g, '')
  const candidate = clean === '/' || !extname(clean) ? join(DIST_DIR, 'index.html') : join(DIST_DIR, clean)

  try {
    const file = await readFile(candidate)
    res.writeHead(200, { 'content-type': MIME[extname(candidate)] ?? 'application/octet-stream', 'cache-control': 'no-cache' })
    res.end(file)
    return true
  } catch {
    try {
      const index = await readFile(join(DIST_DIR, 'index.html'))
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      res.end(index)
      return true
    } catch {
      return false
    }
  }
}

const server = createServer(async (req, res) => {  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`)
  const path = url.pathname

  /* ---------------- 会话令牌 ---------------- */
  const PUBLIC_PATHS = new Set(['/api/health', '/api/register', '/api/login'])
  const authHeader = req.headers.authorization ?? ''
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : ''
  const session = PUBLIC_PATHS.has(path) ? null : verifyToken(bearer)
  const authAccount = session?.account ?? ''

  if (!PUBLIC_PATHS.has(path) && path.startsWith('/api/') && !session) {
    return send(res, 401, { error: '登录已过期，请重新登录' })
  }

  /** 写接口统一用令牌里的账号，避免前端传别人的账号 */
  const json = async (): Promise<Record<string, unknown>> => {
    const body = await readJson(req)
    if (authAccount) {
      body.account = authAccount
      if ('from' in body) body.from = authAccount
      if ('fromAccount' in body) body.fromAccount = authAccount
    }
    return body
  }

  try {
    if (req.method === 'POST' && path === '/api/register') {
      const body = await json()
      const account = str(body.account)
      const password = str(body.password)
      const phone = str(body.phone)
      const email = str(body.email)

      if (!/^[A-Za-z0-9_]{2,20}$/.test(account)) return send(res, 400, { error: '账号要 2–20 位字母、数字或下划线' })
      if (password.length < 6) return send(res, 400, { error: '密码至少 6 位' })
      if (!/^1[3-9]\d{9}$/.test(phone)) return send(res, 400, { error: '手机号格式不对' })
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: '邮箱格式不对' })

      const exists = db.prepare('SELECT id FROM users WHERE account = ?').get(account)
      if (exists) return send(res, 409, { error: '该账号已被注册' })

      const { salt, hash } = hashPassword(password)
      db.prepare(
        'INSERT INTO users (account, pass_hash, pass_salt, phone, email, level, tags, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      ).run(account, hash, salt, phone, email, 'B1', '', Date.now())

      return send(res, 201, {
        ok: true,
        user: { account, level: 'B1', tags: [], assessed: 0 },
        token: signToken(account),
      })
    }

    if (req.method === 'POST' && path === '/api/level/assess') {
      const body = await json()
      const readingText = str(body.readingText)
      const rawAnswers = Array.isArray(body.answers) ? body.answers : []
      const answers = rawAnswers.filter((a): a is string => typeof a === 'string').slice(0, 4)
      const passage = str(body.passage)

      if (!readingText && answers.length === 0) {
        return send(res, 400, { error: '没有识别到任何内容，先用规则分' })
      }
      if (!aiEnabled()) {
        return send(res, 503, { error: '没有配置 DEEPSEEK_API_KEY，先用规则分' })
      }

      try {
        const result = await assessLevel({ readingText, answers, passage })
        return send(res, 200, { ok: true, ...result })
      } catch (err) {
        return send(res, 502, { error: err instanceof Error ? err.message : '模型评分失败' })
      }
    }

    if (req.method === 'POST' && path === '/api/level') {
      const body = await json()
      const account = str(body.account)
      if (!account) return send(res, 400, { error: '缺少 account' })
      if (!db.prepare('SELECT account FROM users WHERE account = ?').get(account)) {
        return send(res, 404, { error: '账号不存在' })
      }

      const INTEREST = ['电影迷', '科技控', '旅行党', '社会派']
      const SOCIAL = ['破冰者', '慢热型', '倾听者']
      const RHYTHM = ['短平快', '深聊派']

      // 兴趣可以多选，也允许自己写（最多 4 个，每个不超过 12 个字）
      const rawInterests = Array.isArray(body.interests) ? body.interests : []
      const interests = [
        ...new Set(
          rawInterests
            .filter((t): t is string => typeof t === 'string')
            .map((t) => t.trim())
            .filter((t) => t.length > 0 && t.length <= 12),
        ),
      ].slice(0, 4)

      const socialRaw = str(body.social)
      const rhythmRaw = str(body.rhythm)
      const social = SOCIAL.includes(socialRaw) || (socialRaw.length > 0 && socialRaw.length <= 12) ? socialRaw : ''
      const rhythm = RHYTHM.includes(rhythmRaw) || (rhythmRaw.length > 0 && rhythmRaw.length <= 12) ? rhythmRaw : ''
      const selfDesc = str(body.selfDesc).slice(0, 40)

      const tags = [...interests, social, rhythm].filter(Boolean)
      if (tags.length === 0) return send(res, 400, { error: '至少回答一道题' })

      /* 评分：朗读准确度 + 流利度（停顿）+ 语速 + 完成度
         现在用的是浏览器识别出的文字和时长，属于"能量得出来的真实信号"；
         以后接入大模型评分，只替换这一段。 */
      const clamp01 = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v))
      const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? v : 0)

      const readingAccuracyRaw = body.readingAccuracy
      const accuracy =
        typeof readingAccuracyRaw === 'number' ? Math.round(clamp01(readingAccuracyRaw, 0, 100)) : null

      const rawAnswers = Array.isArray(body.answers) ? body.answers : []
      const answerList = rawAnswers.slice(0, 4).map((a) => {
        const item = (a ?? {}) as Record<string, unknown>
        return { seconds: num(item.seconds), words: num(item.words), pauses: num(item.pauses) }
      })

      const totalSec = answerList.reduce((s, a) => s + a.seconds, 0)
      const totalWords = answerList.reduce((s, a) => s + a.words, 0)
      const totalPauses = answerList.reduce((s, a) => s + a.pauses, 0)
      const minutes = totalSec / 60
      const ppm = minutes > 0 ? totalPauses / minutes : 12
      const wpm = minutes > 0 ? totalWords / minutes : 0

      const fluency = Math.round(clamp01(100 - ppm * 8, 20, 95))
      const rate = Math.round(clamp01(wpm / 1.5, 20, 95))
      const answered = answerList.filter((a) => a.seconds >= 8).length
      const completion = answerList.length === 0 ? 30 : Math.round(30 + (answered / answerList.length) * 70)

      const overall =
        accuracy === null
          ? Math.round(fluency * 0.4 + rate * 0.3 + completion * 0.3)
          : Math.round(accuracy * 0.35 + fluency * 0.25 + rate * 0.2 + completion * 0.2)
      const ruleLevel = overall >= 80 ? 'B2' : overall >= 55 ? 'B1' : 'A2'

      // 前端如果拿到了模型评分，就以模型等级为准（A2/B1/B2 之外的一律忽略）
      const assess = body.assess as { level?: unknown; comment?: unknown } | undefined
      const modelLevelRaw = String(assess?.level ?? '').toUpperCase()
      const modelLevel = modelLevelRaw === 'A2' || modelLevelRaw === 'B1' || modelLevelRaw === 'B2' ? modelLevelRaw : ''
      const level = modelLevel || ruleLevel
      const comment = typeof assess?.comment === 'string' ? assess.comment.slice(0, 80) : ''

      db.prepare(
        'UPDATE users SET level = ?, tags = ?, assessed = 1, self_desc = ?, level_comment = ? WHERE account = ?',
      ).run(level, tags.join(','), selfDesc, comment, account)

      if (comment) {
        db.prepare(
          'INSERT INTO reviews (user_account, source, topic, strength, improvement, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        ).run(account, 'level', '初始定级', '', comment, Date.now())
      }

      return send(res, 200, {
        ok: true,
        level,
        tags,
        comment,
        scores: { accuracy, fluency, rate, completion, overall },
      })
    }

    if (req.method === 'POST' && path === '/api/login') {
      const body = await json()
      const account = str(body.account)
      const password = str(body.password)

      const row = db.prepare('SELECT * FROM users WHERE account = ?').get(account) as
        | { account: string; pass_hash: string; pass_salt: string; level: string; tags: string; assessed: number }
        | undefined

      if (!row || !verifyPassword(password, row.pass_salt, row.pass_hash)) {
        return send(res, 401, { error: '账号或密码错误' })
      }
      return send(res, 200, {
        ok: true,
        user: {
          account: row.account,
          level: row.level,
          tags: row.tags.split(',').filter(Boolean),
          assessed: row.assessed,
        },
        token: signToken(row.account),
      })
    }

    if (req.method === 'GET' && path === '/api/partners') {
      const mode = url.searchParams.get('mode') ?? 'chill'
      const myTags = (url.searchParams.get('tags') ?? '').split(',').filter(Boolean)
      const myLevel = url.searchParams.get('level') ?? 'B1'
      const me = url.searchParams.get('account') ?? ''
      const topic = url.searchParams.get('topic') ?? ''
      const offset = Math.max(0, Number(url.searchParams.get('offset') ?? 0) || 0)

      const real = realPartners(mode, me, myTags, myLevel, topic)
      const fake = matchPartners(mode, myTags, myLevel)
      const start = fake.length ? offset % fake.length : 0
      const fakePage = [...fake.slice(start), ...fake.slice(0, start)].slice(0, PAGE_SIZE)

      // 真人固定排最前，示例语伴在后面轮换
      return send(res, 200, {
        ok: true,
        partners: [...real.slice(0, PAGE_SIZE), ...fakePage],
        total: fake.length,
        realCount: Math.min(real.length, PAGE_SIZE),
      })
    }

    if (req.method === 'GET' && path === '/api/practices') {
      const account = url.searchParams.get('account') ?? ''
      const rows = db
        .prepare('SELECT partner_name, minutes, created_at FROM practices WHERE user_account = ? ORDER BY created_at DESC')
        .all(account)
      return send(res, 200, { ok: true, practices: rows })
    }

    if (req.method === 'POST' && path === '/api/practices') {
      const body = await json()
      const account = str(body.account)
      const partnerAccount = str(body.partnerAccount)
      let partner = str(body.partner) || 'AI 语伴'
      let tags = Array.isArray(body.tags) ? body.tags.filter((t): t is string => typeof t === 'string') : []
      const minutes = Number(body.minutes) || 1
      const mode = body.mode === 'stretch' ? 'stretch' : 'chill'
      if (!account) return send(res, 400, { error: '缺少 account' })

      // 有对方账号就直接查库拿名字和标签，前端不用自己拼
      if (partnerAccount) {
        const mate = db.prepare('SELECT account, tags FROM users WHERE account = ?').get(partnerAccount) as
          | { account: string; tags: string }
          | undefined
        if (mate) {
          partner = mate.account
          tags = mate.tags.split(',').filter(Boolean)
        }
      }

      db.prepare(
        'INSERT INTO practices (user_account, partner_name, minutes, created_at, mode, partner_tags) VALUES (?, ?, ?, ?, ?, ?)',
      ).run(account, partner, Math.max(1, Math.min(120, minutes)), Date.now(), mode, tags.join(','))
      return send(res, 201, { ok: true })
    }

    if (req.method === 'GET' && path === '/api/profile') {
      const account = url.searchParams.get('account') ?? ''

      const user = db.prepare('SELECT account, level, tags, level_comment, self_desc FROM users WHERE account = ?').get(account) as
        | { account: string; level: string; tags: string; level_comment: string; self_desc: string }
        | undefined
      if (!user) return send(res, 404, { error: '账号不存在' })

      const rows = db
        .prepare(
          'SELECT partner_name, minutes, created_at, mode, partner_tags FROM practices WHERE user_account = ? ORDER BY created_at DESC LIMIT 20',
        )
        .all(account) as {
        partner_name: string
        minutes: number
        created_at: number
        mode: string | null
        partner_tags: string | null
      }[]

      /* 成长图谱与徽章：用全部记录算，不是只算最近 20 条 */
      const all = db
        .prepare('SELECT partner_name, minutes, created_at, mode, partner_tags FROM practices WHERE user_account = ?')
        .all(account) as { partner_name: string; minutes: number; created_at: number; mode: string | null; partner_tags: string | null }[]

      const topicMinutes = new Map<string, number>()
      // 社交偏好标签不是"话题"，不进话题分布
      const SOCIAL_TAGS = new Set(['破冰者', '慢热型', '倾听者', '深聊派'])
      for (const r of all) {
        for (const tag of (r.partner_tags ?? '').split(',').filter(Boolean)) {
          if (SOCIAL_TAGS.has(tag)) continue
          topicMinutes.set(tag, (topicMinutes.get(tag) ?? 0) + r.minutes)
        }
      }
      const topics = [...topicMinutes.entries()]
        .map(([tag, minutes]) => ({ tag, minutes }))
        .sort((a, b) => b.minutes - a.minutes)

      const sessions = all.length
      const totalMinutes = all.reduce((s, r) => s + r.minutes, 0)
      const maxMinutes = all.reduce((m, r) => Math.max(m, r.minutes), 0)
      const hasStretch = all.some((r) => r.mode === 'stretch')
      const partnerCount = new Set(all.map((r) => r.partner_name)).size

      const days = [...new Set(all.map((r) => new Date(Number(r.created_at)).toISOString().slice(0, 10)))]
        .sort()
        .reverse()
      let streak = days.length ? 1 : 0
      for (let i = 1; i < days.length; i++) {
        const a = new Date(`${days[i - 1]}T00:00:00Z`).getTime()
        const b = new Date(`${days[i]}T00:00:00Z`).getTime()
        if (a - b === 86400000) streak++
        else break
      }

      const badges = [
        { id: 'first', title: '第一次开口', unlocked: sessions >= 1 },
        { id: 'streak5', title: '连续 5 天', unlocked: streak >= 5 },
        { id: 'ten', title: '10 分钟不冷场', unlocked: maxMinutes >= 10 },
        { id: 'stretch', title: '完成进阶挑战', unlocked: hasStretch },
        { id: 'min300', title: '累计 300 分钟', unlocked: totalMinutes >= 300 },
        { id: 'friends3', title: '交到 3 个语伴', unlocked: partnerCount >= 3 },
        { id: 'b2', title: '等级升到 B2', unlocked: user.level === 'B2' },
        // 需要"回看对话"这个行为才能算，先固定未解锁
        { id: 'review20', title: '回看 20 次', unlocked: false },
      ]

      const lastReview = db
        .prepare(
          'SELECT source, topic, strength, improvement, created_at FROM reviews WHERE user_account = ? ORDER BY created_at DESC LIMIT 1',
        )
        .get(account) as
        | { source: string; topic: string; strength: string; improvement: string; created_at: number }
        | undefined

      return send(res, 200, {
        ok: true,
        user: {
          account: user.account,
          level: user.level,
          tags: user.tags.split(',').filter(Boolean),
          levelComment: user.level_comment ?? '',
          selfDesc: user.self_desc ?? '',
        },
        lastReview: lastReview
          ? {
              source: lastReview.source,
              topic: lastReview.topic,
              strength: lastReview.strength,
              improvement: lastReview.improvement,
              at: lastReview.created_at,
            }
          : null,
        stats: { totalMinutes, sessions },
        recent: rows.map((r) => ({
          partner: r.partner_name,
          minutes: r.minutes,
          at: r.created_at,
          mode: r.mode,
          tags: (r.partner_tags ?? '').split(',').filter(Boolean),
        })),
        topics,
        badges,
      })
    }

    if (req.method === 'POST' && path === '/api/room/invite') {
      pruneRooms()
      const body = await json()
      const account = str(body.account)
      const clientId = str(body.clientId)
      if (!account || !clientId) return send(res, 400, { error: '缺少 account 或 clientId' })

      const room: Room = {
        id: newRoomId(),
        partner: str(body.partner) || '语伴',
        mode: body.mode === 'stretch' ? 'stretch' : 'chill',
        topic: str(body.topic),
        tags: Array.isArray(body.tags) ? body.tags.filter((t): t is string => typeof t === 'string') : [],
        host: { clientId, account },
        guest: null,
        createdAt: Date.now(),
        startedAt: null,
        seq: 0,
        messages: [],
        recorded: false,
      }
      saveRoomRow(room)
      rooms.set(room.id, room)
      return send(res, 201, { ok: true, roomId: room.id })
    }

    if (req.method === 'POST' && path === '/api/room/join') {
      const body = await json()
      const room = rooms.get(str(body.roomId).toUpperCase())
      const account = str(body.account)
      const clientId = str(body.clientId)
      if (!room) return send(res, 404, { error: '房间不存在或已结束' })
      if (!account || !clientId) return send(res, 400, { error: '缺少 account 或 clientId' })
      if (room.host.clientId === clientId) return send(res, 200, { ok: true, room: publicRoom(room) })
      if (room.guest && room.guest.clientId !== clientId) return send(res, 409, { error: '这个房间已经满了' })
      room.guest = { clientId, account }
      room.startedAt = Date.now()
      room.recorded = false
      return send(res, 200, { ok: true, room: publicRoom(room) })
    }

    if (req.method === 'GET' && path === '/api/room/state') {
      const room = rooms.get((url.searchParams.get('roomId') ?? '').toUpperCase())
      if (!room) return send(res, 404, { error: '房间不存在或已结束' })
      const cid = url.searchParams.get('clientId') ?? ''
      const role = room.host.clientId === cid ? 'host' : room.guest?.clientId === cid ? 'guest' : 'none'
      return send(res, 200, { ok: true, room: publicRoom(room), role })
    }

    if (req.method === 'POST' && path === '/api/room/leave') {
      const body = await json()
      const room = rooms.get(str(body.roomId).toUpperCase())
      if (!room) return send(res, 200, { ok: true })
      const clientId = str(body.clientId)
      if (room.host.clientId === clientId) {
        recordSession(room)
        endRoomRow(room.id)
        rooms.delete(room.id)
      } else if (room.guest && room.guest.clientId === clientId) {
        recordSession(room)
        room.guest = null
        room.startedAt = null
      }
      return send(res, 200, { ok: true })
    }

    if (req.method === 'POST' && path === '/api/signal') {
      const body = await json()
      const room = rooms.get(str(body.roomId).toUpperCase())
      if (!room) return send(res, 404, { error: '房间不存在' })
      room.seq += 1
      room.messages.push({ seq: room.seq, from: str(body.from), kind: str(body.kind), data: body.data })
      if (room.messages.length > 500) room.messages.splice(0, room.messages.length - 500)
      return send(res, 200, { ok: true, seq: room.seq })
    }

    if (req.method === 'GET' && path === '/api/signal') {
      const room = rooms.get((url.searchParams.get('roomId') ?? '').toUpperCase())
      if (!room) return send(res, 404, { error: '房间不存在' })
      const since = Number(url.searchParams.get('since') ?? 0) || 0
      return send(res, 200, {
        ok: true,
        seq: room.seq,
        messages: room.messages.filter((m) => m.seq > since),
      })
    }

    if (req.method === 'POST' && path === '/api/queue') {
      const body = await json()
      const mode = body.mode === 'stretch' ? 'stretch' : 'chill'
      const account = str(body.account)
      const clientId = str(body.clientId)
      if (!account || !clientId) return send(res, 400, { error: '缺少 account 或 clientId' })

      // 已经配上房间了？下次轮询直接把房间号给他
      const paired = pendingRoom.get(clientId)
      if (paired) {
        if (rooms.has(paired)) return send(res, 200, { ok: true, roomId: paired })
        pendingRoom.delete(clientId)
      }

      const others = freshWaiters(mode).filter((w) => w.clientId !== clientId)
      const partner = others[0]

      if (partner) {
        const room: Room = {
          id: newRoomId(),
          partner: account,
          mode,
          topic: str(body.topic),
          tags: [],
          host: { clientId: partner.clientId, account: partner.account },
          guest: { clientId, account },
          createdAt: Date.now(),
          startedAt: Date.now(),
          seq: 0,
          messages: [],
          recorded: false,
        }
        saveRoomRow(room)
      rooms.set(room.id, room)
        pendingRoom.set(partner.clientId, room.id)
        pendingRoom.set(clientId, room.id)
        waitingByMode.set(mode, others.slice(1))
        return send(res, 200, { ok: true, roomId: room.id })
      }

      const me: Waiter = { account, clientId, lastSeen: Date.now() }
      waitingByMode.set(mode, [...others, me])
      return send(res, 200, { ok: true, waiting: true })
    }

    if (req.method === 'POST' && path === '/api/queue/leave') {
      const body = await json()
      const mode = body.mode === 'stretch' ? 'stretch' : 'chill'
      const clientId = str(body.clientId)
      waitingByMode.set(mode, freshWaiters(mode).filter((w) => w.clientId !== clientId))
      pendingRoom.delete(clientId)
      return send(res, 200, { ok: true })
    }

    if (req.method === 'POST' && path === '/api/presence') {
      const body = await json()
      const account = str(body.account)
      const clientId = str(body.clientId)
      if (!account || !clientId) return send(res, 400, { error: '缺少 account 或 clientId' })
      const row = db.prepare('SELECT level FROM users WHERE account = ?').get(account) as { level: string } | undefined
      const mode = body.mode === 'chill' || body.mode === 'stretch' ? body.mode : null
      const topic = str(body.topic) || null
      online.set(clientId, { account, level: row?.level ?? 'B1', mode, topic, lastSeen: Date.now() })
      return send(res, 200, { ok: true, online: onlineOthers(account) })
    }

    if (req.method === 'POST' && path === '/api/invite') {
      const body = await json()
      const fromAccount = str(body.fromAccount)
      const fromClientId = str(body.fromClientId)
      const toAccount = str(body.toAccount)
      const mode = body.mode === 'stretch' ? 'stretch' : 'chill'
      if (!fromAccount || !fromClientId || !toAccount) return send(res, 400, { error: '缺少参数' })

      const room: Room = {
        id: newRoomId(),
        partner: toAccount,
        mode,
        topic: str(body.topic),
        tags: [],
        host: { clientId: fromClientId, account: fromAccount },
        guest: null,
        createdAt: Date.now(),
        startedAt: null,
        seq: 0,
        messages: [],
        recorded: false,
      }
      saveRoomRow(room)
      rooms.set(room.id, room)

      const invite: Invite = {
        id: newInviteId(),
        fromAccount,
        fromClientId,
        toAccount,
        roomId: room.id,
        createdAt: Date.now(),
      }
      invites.set(invite.id, invite)
      return send(res, 201, { ok: true, roomId: room.id, inviteId: invite.id })
    }

    if (req.method === 'GET' && path === '/api/invites') {
      const account = url.searchParams.get('account') ?? ''
      const list = [...invites.values()]
        .filter((i) => i.toAccount === account)
        .filter((i) => {
          const room = rooms.get(i.roomId)
          return Boolean(room && !room.guest)
        })
        .map((i) => {
          const from = db.prepare('SELECT tags FROM users WHERE account = ?').get(i.fromAccount) as
            | { tags: string }
            | undefined
          return {
            id: i.id,
            from: i.fromAccount,
            roomId: i.roomId,
            mode: rooms.get(i.roomId)?.mode ?? 'chill',
            tags: (from?.tags ?? '').split(',').filter(Boolean),
          }
        })
      return send(res, 200, { ok: true, invites: list })
    }

    if (req.method === 'POST' && path === '/api/invite/respond') {
      const body = await json()
      const invite = invites.get(str(body.inviteId).toUpperCase())
      const account = str(body.account)
      const clientId = str(body.clientId)
      if (!invite || invite.toAccount !== account) return send(res, 404, { error: '邀请已失效' })

      if (body.accept !== true) {
        invites.delete(invite.id)
        return send(res, 200, { ok: true, accepted: false })
      }

      const room = rooms.get(invite.roomId)
      if (!room) {
        invites.delete(invite.id)
        return send(res, 404, { error: '房间已结束' })
      }
      room.guest = { clientId, account }
      room.startedAt = Date.now()
      room.recorded = false
      saveRoomRow(room)
      invites.delete(invite.id)
      return send(res, 200, { ok: true, accepted: true, roomId: room.id })
    }

    if (req.method === 'POST' && path === '/api/room/create') {
      const body = await json()
      const account = str(body.account)
      const clientId = str(body.clientId)
      if (!account || !clientId) return send(res, 400, { error: '缺少 account 或 clientId' })
      const room: Room = {
        id: newRoomId(),
        partner: '待加入',
        mode: body.mode === 'stretch' ? 'stretch' : 'chill',
        topic: str(body.topic),
        tags: [],
        host: { clientId, account },
        guest: null,
        createdAt: Date.now(),
        startedAt: null,
        seq: 0,
        messages: [],
        recorded: false,
      }
      saveRoomRow(room)
      rooms.set(room.id, room)
      return send(res, 201, { ok: true, roomId: room.id })
    }

    if (req.method === 'POST' && path === '/api/transcript') {
      const body = await json()
      const account = str(body.account)
      const roomId = str(body.roomId)
      const text = str(body.text)
      const mode = body.mode === 'stretch' ? 'stretch' : 'chill'
      if (!account || !roomId || !text) return send(res, 400, { error: '缺少参数' })
      db.prepare(
        'INSERT INTO transcripts (user_account, room_id, mode, text, created_at) VALUES (?, ?, ?, ?, ?)',
      ).run(account, roomId, mode, text.slice(0, 20000), Date.now())
      return send(res, 201, { ok: true })
    }

    if (req.method === 'GET' && path === '/api/ai/status') {
      return send(res, 200, { ok: true, enabled: aiEnabled() })
    }

    if (req.method === 'POST' && path === '/api/ai/session') {
      const body = await json()
      const account = str(body.account)
      const topic = str(body.topic) || '最近一件让你开心的小事'
      const mode = body.mode === 'stretch' ? 'stretch' : 'chill'
      const social = str(body.social)
      if (!account) return send(res, 400, { error: '缺少 account' })

      const persona = personaFor(social)
      const session: AiSession = {
        id: newRoomId(),
        account,
        topic,
        mode,
        personaName: persona.name,
        messages: [{ role: 'system', content: persona.system }],
        createdAt: Date.now(),
      }
      aiSessions.set(session.id, session)
      pruneAiSessions()

      const greeting = greetingFor(topic, persona)
      session.messages.push({ role: 'assistant', content: greeting })
      return send(res, 201, {
        ok: true,
        sessionId: session.id,
        greeting,
        persona: persona.name,
        aiEnabled: aiEnabled(),
      })
    }

    if (req.method === 'POST' && path === '/api/ai/chat') {
      const body = await json()
      const session = aiSessions.get(str(body.sessionId))
      const message = str(body.message)
      if (!session) return send(res, 404, { error: '这个 AI 练习已经结束' })
      if (!message) return send(res, 400, { error: '说点什么再发' })

      session.messages.push({ role: 'user', content: message.slice(0, 800) })
      // 只保留最近 12 轮，避免上下文过长
      const history = [session.messages[0], ...session.messages.slice(-12)]

      try {
        const reply = await chat(history)
        session.messages.push({ role: 'assistant', content: reply })
        return send(res, 200, { ok: true, reply })
      } catch (err) {
        return send(res, 502, { error: err instanceof Error ? err.message : 'AI 暂时不可用' })
      }
    }

    if (req.method === 'POST' && path === '/api/ai/review') {
      const body = await json()
      const session = aiSessions.get(str(body.sessionId))
      const topic = session?.topic ?? str(body.topic)
      const transcript = str(body.transcript) || session?.messages.map((m) => `${m.role}: ${m.content}`).join('\n') || ''
      const account = str(body.account) || session?.account || ''
      if (!topic) return send(res, 400, { error: '缺少话题' })
      try {
        const result = await review(transcript, topic)
        if (account) {
          db.prepare(
            'INSERT INTO reviews (user_account, source, topic, strength, improvement, created_at) VALUES (?, ?, ?, ?, ?, ?)',
          ).run(account, session ? 'ai' : 'room', topic, result.strength, result.improvement, Date.now())
        }
        return send(res, 200, { ok: true, ...result })
      } catch (err) {
        return send(res, 502, { error: err instanceof Error ? err.message : 'AI 暂时不可用' })
      }
    }

    /* ---------------- 好友 / 互评 / 私信 ---------------- */

    if (req.method === 'GET' && path === '/api/friends') {
      const account = url.searchParams.get('account') ?? ''
      if (!account) return send(res, 400, { error: '缺少 account' })

      const rows = db
        .prepare(
          'SELECT requester, addressee, status, created_at FROM friendships WHERE requester = ? OR addressee = ?',
        )
        .all(account, account) as { requester: string; addressee: string; status: string; created_at: number }[]

      const friends: unknown[] = []
      const incoming: unknown[] = []
      const outgoing: unknown[] = []

      for (const row of rows) {
        const other = row.requester === account ? row.addressee : row.requester
        const card = userCard(other)
        if (!card) continue
        if (row.status === 'accepted') {
          const unread = db
            .prepare('SELECT COUNT(*) AS c FROM messages WHERE to_account = ? AND from_account = ? AND read_at IS NULL')
            .get(account, other) as { c: number }
          friends.push({ ...card, unread: unread.c, since: row.created_at })
        } else if (row.addressee === account) {
          incoming.push({ ...card, requestedAt: row.created_at })
        } else {
          outgoing.push({ ...card, requestedAt: row.created_at })
        }
      }

      return send(res, 200, { ok: true, friends, incoming, outgoing })
    }

    if (req.method === 'POST' && path === '/api/friends/request') {
      const body = await json()
      const account = str(body.account)
      const target = str(body.target)
      if (!account || !target) return send(res, 400, { error: '缺少账号' })
      if (account === target) return send(res, 400, { error: '不能加自己' })
      if (!userCard(target)) return send(res, 404, { error: '没有这个账号' })

      const existing = db
        .prepare(
          `SELECT requester, addressee, status FROM friendships
           WHERE (requester = ? AND addressee = ?) OR (requester = ? AND addressee = ?)`,
        )
        .get(account, target, target, account) as
        | { requester: string; addressee: string; status: string }
        | undefined

      if (existing?.status === 'accepted') return send(res, 409, { error: '已经是好友了' })
      if (existing) {
        if (existing.requester === account) return send(res, 409, { error: '已经发过请求，等对方确认' })
        // 对方先发过 → 直接成为好友
        db.prepare('UPDATE friendships SET status = ? WHERE requester = ? AND addressee = ?').run(
          'accepted',
          target,
          account,
        )
        return send(res, 200, { ok: true, accepted: true })
      }

      db.prepare('INSERT INTO friendships (requester, addressee, status, created_at) VALUES (?, ?, ?, ?)').run(
        account,
        target,
        'pending',
        Date.now(),
      )
      return send(res, 201, { ok: true, accepted: false })
    }

    if (req.method === 'POST' && path === '/api/friends/respond') {
      const body = await json()
      const account = str(body.account)
      const from = str(body.from)
      const accept = body.accept === true
      if (!account || !from) return send(res, 400, { error: '缺少账号' })

      const row = db
        .prepare('SELECT status FROM friendships WHERE requester = ? AND addressee = ?')
        .get(from, account) as { status: string } | undefined
      if (!row) return send(res, 404, { error: '没有这条请求' })

      if (accept) {
        db.prepare('UPDATE friendships SET status = ? WHERE requester = ? AND addressee = ?').run(
          'accepted',
          from,
          account,
        )
        return send(res, 200, { ok: true, accepted: true })
      }
      db.prepare('DELETE FROM friendships WHERE requester = ? AND addressee = ?').run(from, account)
      return send(res, 200, { ok: true, accepted: false })
    }

    if (req.method === 'POST' && path === '/api/friends/remove') {
      const body = await json()
      const account = str(body.account)
      const friend = str(body.friend)
      db.prepare(
        `DELETE FROM friendships
         WHERE (requester = ? AND addressee = ?) OR (requester = ? AND addressee = ?)`,
      ).run(account, friend, friend, account)
      return send(res, 200, { ok: true })
    }

    if (req.method === 'GET' && path === '/api/friends/search') {
      const q = (url.searchParams.get('q') ?? '').trim()
      const account = url.searchParams.get('account') ?? ''
      if (!q) return send(res, 200, { ok: true, users: [] })
      if (q === account) return send(res, 200, { ok: true, users: [] })

      const rows = db
        .prepare('SELECT account FROM users WHERE account LIKE ? AND account <> ? LIMIT 10')
        .all(`%${q}%`, account) as { account: string }[]

      const users = rows
        .map((r) => {
          const card = userCard(r.account)
          if (!card) return null
          const rel = db
            .prepare(
              `SELECT requester, addressee, status FROM friendships
               WHERE (requester = ? AND addressee = ?) OR (requester = ? AND addressee = ?)`,
            )
            .get(account, r.account, r.account, account) as
            | { requester: string; addressee: string; status: string }
            | undefined
          const state = !rel
            ? 'none'
            : rel.status === 'accepted'
              ? 'friend'
              : rel.requester === account
                ? 'outgoing'
                : 'incoming'
          return { ...card, state }
        })
        .filter(Boolean)

      return send(res, 200, { ok: true, users })
    }

    if (req.method === 'GET' && path === '/api/users/view') {
      const target = url.searchParams.get('account') ?? ''
      const viewer = url.searchParams.get('viewer') ?? ''
      const card = userCard(target)
      if (!card) return send(res, 404, { error: '没有这个账号' })

      const peer = db
        .prepare('SELECT COUNT(*) AS c, AVG(fluency) AS f, AVG(pronunciation) AS p, AVG(vocabulary) AS v, AVG(content) AS ct FROM peer_reviews WHERE to_account = ?')
        .get(target) as { c: number; f: number | null; p: number | null; v: number | null; ct: number | null }

      const comments = db
        .prepare('SELECT from_account, comment, created_at FROM peer_reviews WHERE to_account = ? AND comment <> ? ORDER BY created_at DESC LIMIT 3')
        .all(target, '') as { from_account: string; comment: string; created_at: number }[]

      const isFriend = Boolean(
        db
          .prepare(
            `SELECT 1 FROM friendships WHERE status = 'accepted'
             AND ((requester = ? AND addressee = ?) OR (requester = ? AND addressee = ?))`,
          )
          .get(viewer, target, target, viewer),
      )

      return send(res, 200, {
        ok: true,
        user: card,
        isFriend,
        peer: {
          count: peer.c,
          avg: {
            fluency: Math.round(peer.f ?? 0),
            pronunciation: Math.round(peer.p ?? 0),
            vocabulary: Math.round(peer.v ?? 0),
            content: Math.round(peer.ct ?? 0),
          },
          comments,
        },
      })
    }

    if (req.method === 'GET' && path === '/api/peer-review/latest') {
      const to = url.searchParams.get('to') ?? ''
      const from = url.searchParams.get('from') ?? ''
      if (!to) return send(res, 400, { error: '缺少账号' })

      const row = (
        from
          ? db
              .prepare(
                'SELECT from_account, to_account, fluency, pronunciation, vocabulary, content, comment, created_at FROM peer_reviews WHERE to_account = ? AND from_account = ? ORDER BY created_at DESC LIMIT 1',
              )
              .get(to, from)
          : db
              .prepare(
                'SELECT from_account, to_account, fluency, pronunciation, vocabulary, content, comment, created_at FROM peer_reviews WHERE to_account = ? ORDER BY created_at DESC LIMIT 1',
              )
              .get(to)
      ) as
        | {
            from_account: string
            to_account: string
            fluency: number
            pronunciation: number
            vocabulary: number
            content: number
            comment: string
            created_at: number
          }
        | undefined

      return send(res, 200, { ok: true, review: row ?? null })
    }

    if (req.method === 'POST' && path === '/api/peer-review') {
      const body = await json()
      const from = str(body.from)
      const to = str(body.to)
      if (!from || !to || from === to) return send(res, 400, { error: '缺少账号' })

      const clampStar = (v: unknown): number => {
        const n = Number(v)
        return Number.isFinite(n) ? Math.max(1, Math.min(5, Math.round(n))) : 3
      }

      db.prepare(
        `INSERT INTO peer_reviews (from_account, to_account, room_id, fluency, pronunciation, vocabulary, content, comment, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).run(
        from,
        to,
        str(body.roomId),
        clampStar(body.fluency),
        clampStar(body.pronunciation),
        clampStar(body.vocabulary),
        clampStar(body.content),
        str(body.comment).slice(0, 120),
        Date.now(),
      )

      return send(res, 201, { ok: true })
    }

    if (req.method === 'GET' && path === '/api/messages') {
      const account = url.searchParams.get('account') ?? ''
      const withWho = url.searchParams.get('with') ?? ''
      if (!account || !withWho) return send(res, 400, { error: '缺少账号' })

      const list = db
        .prepare(
          `SELECT id, from_account, to_account, text, created_at FROM messages
           WHERE (from_account = ? AND to_account = ?) OR (from_account = ? AND to_account = ?)
           ORDER BY created_at ASC LIMIT 200`,
        )
        .all(account, withWho, withWho, account) as {
        id: number
        from_account: string
        to_account: string
        text: string
        created_at: number
      }[]

      db.prepare('UPDATE messages SET read_at = ? WHERE to_account = ? AND from_account = ? AND read_at IS NULL').run(
        Date.now(),
        account,
        withWho,
      )

      return send(res, 200, { ok: true, messages: list })
    }

    if (req.method === 'POST' && path === '/api/messages') {
      const body = await json()
      const from = str(body.from)
      const to = str(body.to)
      const text = str(body.text).slice(0, 500)
      if (!from || !to || !text) return send(res, 400, { error: '写点什么再发' })
      db.prepare('INSERT INTO messages (from_account, to_account, text, created_at) VALUES (?, ?, ?, ?)').run(
        from,
        to,
        text,
        Date.now(),
      )
      return send(res, 201, { ok: true })
    }

    /* ---------------- 社交广场 ---------------- */

    if (req.method === 'GET' && path === '/api/feed') {
      const account = url.searchParams.get('account') ?? ''
      const topic = url.searchParams.get('topic') ?? ''
      const friendsOnly = url.searchParams.get('friends') === '1'
      const offset = Math.max(0, Number(url.searchParams.get('offset') ?? 0) || 0)

      let friendSet: Set<string> | null = null
      if (friendsOnly && account) {
        const rows = db
          .prepare(
            `SELECT CASE WHEN requester = ? THEN addressee ELSE requester END AS friend
             FROM friendships WHERE status = 'accepted' AND (requester = ? OR addressee = ?)`,
          )
          .all(account, account, account) as { friend: string }[]
        friendSet = new Set(rows.map((r) => r.friend))
        friendSet.add(account)
      }

      const where: string[] = []
      const params: (string | number)[] = []
      if (topic) {
        where.push('topic = ?')
        params.push(topic)
      }
      if (friendSet) {
        const names = [...friendSet]
        where.push(`account IN (${names.map(() => '?').join(', ')})`)
        params.push(...names)
      }
      params.push(10, offset)

      const rows = db
        .prepare(
          `SELECT id, account, kind, topic, text, audio, duration, created_at FROM posts
           ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
           ORDER BY created_at DESC LIMIT ? OFFSET ?`,
        )
        .all(...params) as {
        id: number
        account: string
        kind: string
        topic: string
        text: string
        audio: string
        duration: number
        created_at: number
      }[]

      const posts = rows.map((p) => {
        const author = userCard(p.account)
        const likes = db.prepare('SELECT COUNT(*) AS c FROM post_likes WHERE post_id = ?').get(p.id) as { c: number }
        const liked = Boolean(
          db.prepare('SELECT 1 FROM post_likes WHERE post_id = ? AND account = ?').get(p.id, account),
        )
        const comments = db
          .prepare(
            'SELECT id, account, text, created_at FROM post_comments WHERE post_id = ? ORDER BY created_at ASC LIMIT 50',
          )
          .all(p.id) as { id: number; account: string; text: string; created_at: number }[]
        return {
          id: p.id,
          account: p.account,
          authorLevel: author?.level ?? 'B1',
          authorTags: author?.tags ?? [],
          kind: p.kind,
          topic: p.topic,
          text: p.text,
          audio: p.audio,
          duration: p.duration,
          at: p.created_at,
          likes: likes.c,
          liked,
          mine: p.account === account,
          comments: comments.map((c) => ({ id: c.id, account: c.account, text: c.text, at: c.created_at })),
        }
      })

      const topics = db
        .prepare('SELECT topic, COUNT(*) AS c FROM posts WHERE topic <> ? GROUP BY topic ORDER BY c DESC LIMIT 12')
        .all('') as { topic: string; c: number }[]

      return send(res, 200, { ok: true, posts, topics, offset })
    }

    if (req.method === 'POST' && path === '/api/posts') {
      const body = await json()
      const account = str(body.account)
      const kind = body.kind === 'voice' ? 'voice' : 'quote'
      const topic = str(body.topic).slice(0, 20)
      const text = str(body.text).slice(0, 200)
      const audio = str(body.audio)
      const duration = Math.max(0, Math.round(Number(body.duration) || 0))

      if (!account || !userCard(account)) return send(res, 400, { error: '缺少账号' })
      if (kind === 'quote' && !text) return send(res, 400, { error: '写一句再发' })
      if (kind === 'voice' && !audio) return send(res, 400, { error: '没有录到声音' })
      if (kind === 'voice' && duration > 60) return send(res, 400, { error: '语音最长 60 秒' })
      if (audio.length > 3_000_000) return send(res, 413, { error: '录音太大了' })

      const info = db
        .prepare(
          'INSERT INTO posts (account, kind, topic, text, audio, duration, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        )
        .run(account, kind, topic, text, kind === 'voice' ? audio : '', duration, Date.now())

      return send(res, 201, { ok: true, postId: Number(info.lastInsertRowid) })
    }

    if (req.method === 'POST' && path === '/api/posts/like') {
      const body = await json()
      const postId = Number(body.postId)
      const account = str(body.account)
      if (!postId || !account) return send(res, 400, { error: '缺少参数' })

      const existing = db
        .prepare('SELECT id FROM post_likes WHERE post_id = ? AND account = ?')
        .get(postId, account) as { id: number } | undefined
      if (existing) {
        db.prepare('DELETE FROM post_likes WHERE id = ?').run(existing.id)
      } else {
        db.prepare('INSERT INTO post_likes (post_id, account, created_at) VALUES (?, ?, ?)').run(
          postId,
          account,
          Date.now(),
        )
      }
      const count = db.prepare('SELECT COUNT(*) AS c FROM post_likes WHERE post_id = ?').get(postId) as { c: number }
      return send(res, 200, { ok: true, liked: !existing, likes: count.c })
    }

    if (req.method === 'POST' && path === '/api/posts/comment') {
      const body = await json()
      const postId = Number(body.postId)
      const account = str(body.account)
      const text = str(body.text).slice(0, 200)
      if (!postId || !account || !text) return send(res, 400, { error: '写点什么再发' })
      if (!db.prepare('SELECT 1 FROM posts WHERE id = ?').get(postId)) return send(res, 404, { error: '帖子不存在' })

      db.prepare('INSERT INTO post_comments (post_id, account, text, created_at) VALUES (?, ?, ?, ?)').run(
        postId,
        account,
        text,
        Date.now(),
      )
      return send(res, 201, { ok: true })
    }

    if (req.method === 'POST' && path === '/api/posts/delete') {
      const body = await json()
      const postId = Number(body.postId)
      const account = str(body.account)
      const post = db.prepare('SELECT account FROM posts WHERE id = ?').get(postId) as
        | { account: string }
        | undefined
      if (!post) return send(res, 404, { error: '帖子不存在' })
      if (post.account !== account) return send(res, 403, { error: '只能删自己的帖子' })

      db.prepare('DELETE FROM posts WHERE id = ?').run(postId)
      db.prepare('DELETE FROM post_likes WHERE post_id = ?').run(postId)
      db.prepare('DELETE FROM post_comments WHERE post_id = ?').run(postId)
      return send(res, 200, { ok: true })
    }

    if (req.method === 'GET' && path === '/api/ice') {
      const iceServers: { urls: string; username?: string; credential?: string }[] = [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
      ]
      const turnUrl = (process.env.TURN_URL ?? '').trim()
      if (turnUrl) {
        iceServers.push({
          urls: turnUrl,
          username: process.env.TURN_USERNAME ?? '',
          credential: process.env.TURN_CREDENTIAL ?? '',
        })
      }
      return send(res, 200, { ok: true, iceServers, turn: Boolean(turnUrl) })
    }

    if (path === '/api/health') return send(res, 200, { ok: true })

    /* 生产模式：同一个端口顺便托管打包好的前端（dist/） */
    if (req.method === 'GET' && !path.startsWith('/api/')) {
      const served = await serveStatic(path, res)
      if (served) return
    }

    return send(res, 404, { error: '没有这个接口：' + path })
  } catch (err) {
    console.error('[api] 出错：', err)
    return send(res, 500, { error: '服务端出错，看终端日志' })
  }
})

// 房间表在内存里也要有一份：重启后把两小时内没结束的房间捞回来
loadOpenRooms()

server.listen(PORT, () => {
  console.log(`[api] http://localhost:${PORT} 就绪`)
})
