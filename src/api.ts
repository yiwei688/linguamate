// 前端唯一的"出网口"：所有和数据库打交道的请求都从这里走。
// 地址写 /api，开发时由 Vite 转发到 8787 端口（见 vite.config.ts），所以不会遇到跨域。

import { mockRequest } from './mock'

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string }

const TOKEN_KEY = 'linguamate.token'

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem(TOKEN_KEY) ?? ''
  return token ? { authorization: `Bearer ${token}` } : {}
}

async function request<T>(path: string, body?: unknown): Promise<ApiResult<T>> {
  // 静态演示模式（GitHub Pages）：不发请求，直接用浏览器里的假数据
  if (__STATIC_DEMO__) return mockRequest<T>(path, body)

  try {
    const res = await fetch('/api' + path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: body === undefined ? authHeaders() : { 'content-type': 'application/json', ...authHeaders() },
      body: body === undefined ? undefined : JSON.stringify(body),
    })

    if (res.status === 401) {
      // 令牌过期：清掉本地会话，回登录页
      localStorage.removeItem('linguamate.session')
      localStorage.removeItem(TOKEN_KEY)
      const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
      if (!location.hash.startsWith('#/login')) location.hash = '#/login'
      return { ok: false, error: typeof data.error === 'string' ? data.error : '登录已过期，请重新登录' }
    }

    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      return { ok: false, error: typeof data.error === 'string' ? data.error : `请求失败（${res.status}）` }
    }
    return { ok: true, data: data as T }
  } catch {
    return { ok: false, error: '连不上数据库服务（8787 端口没开？）' }
  }
}

export type SessionUser = { account: string; level: string; tags: string[]; assessed: number }

export type Partner = {
  name: string
  level: string
  color: string
  tags: string[]
  shared: string[]
  diff: string[]
  online?: boolean
  topic?: string
  sameTopic?: boolean
}

export type PracticeItem = {
  partner: string
  minutes: number
  at: number
  mode: 'chill' | 'stretch' | null
  tags: string[]
}

export type Profile = {
  user: { account: string; level: string; tags: string[]; levelComment?: string; selfDesc?: string }
  lastReview?: { source: string; topic: string; strength: string; improvement: string; at: number } | null
  stats: { totalMinutes: number; sessions: number }
  recent: PracticeItem[]
  topics: { tag: string; minutes: number }[]
  badges: { id: string; title: string; unlocked: boolean }[]
}

export type FriendCard = {
  account: string
  level: string
  tags: string[]
  sessions: number
  minutes: number
  unread?: number
  since?: number
  requestedAt?: number
  state?: 'none' | 'friend' | 'incoming' | 'outgoing'
}

export type PeerSummary = {
  count: number
  avg: { fluency: number; pronunciation: number; vocabulary: number; content: number }
  comments: { from_account: string; comment: string; created_at: number }[]
}

export type FeedComment = { id: number; account: string; text: string; at: number }

export type FeedPost = {
  id: number
  account: string
  authorLevel: string
  authorTags: string[]
  kind: string
  topic: string
  text: string
  audio: string
  duration: number
  at: number
  likes: number
  liked: boolean
  mine: boolean
  comments: FeedComment[]
}

export type RoomPublic = {
  id: string
  partner: string
  mode: string
  topic: string
  tags: string[]
  host: { account: string }
  guest: { account: string } | null
  startedAt: number | null
}

export type SignalMessage = { seq: number; from: string; kind: string; data: unknown }

export const api = {
  register: (input: { account: string; password: string; phone: string; email: string }) =>
    request<{ ok: true; user: SessionUser; token: string }>('/register', input),

  login: (input: { account: string; password: string }) =>
    request<{ ok: true; user: SessionUser; token: string }>('/login', input),

  levelAssess: (input: { readingText: string; answers: string[]; passage: string }) =>
    request<{
      ok: true
      level: string
      grammar: number
      vocabulary: number
      coherence: number
      comment: string
    }>('/level/assess', input),

  level: (input: {
    account: string
    readingSeconds: number
    readingAccuracy: number | null
    readingWords: number
    answers: { seconds: number; words: number; pauses: number }[]
    interests: string[]
    social: string
    rhythm: string
    selfDesc: string
    assess?: { level: string; comment: string }
  }) =>
    request<{
      ok: true
      level: string
      tags: string[]
      comment: string
      scores: {
        accuracy: number | null
        fluency: number
        rate: number
        completion: number
        overall: number
      }
    }>('/level', input),

  partners: (account: string, mode: string, tags: string[], level: string, offset = 0, topic = '') =>
    request<{ ok: true; partners: Partner[]; total: number; realCount: number }>(
      `/partners?mode=${encodeURIComponent(mode)}&tags=${encodeURIComponent(tags.join(','))}&level=${encodeURIComponent(level)}&offset=${offset}&account=${encodeURIComponent(account)}&topic=${encodeURIComponent(topic)}`,
    ),

  practices: (account: string) =>
    request<{ ok: true; practices: { partner_name: string; minutes: number; created_at: number }[] }>(
      `/practices?account=${encodeURIComponent(account)}`,
    ),

  addPractice: (input: {
    account: string
    partnerAccount?: string
    partner?: string
    minutes: number
    mode?: string
    tags?: string[]
  }) => request<{ ok: true }>('/practices', input),

  profile: (account: string) =>
    request<{ ok: true } & Profile>(`/profile?account=${encodeURIComponent(account)}`),

  roomInvite: (input: { account: string; partner: string; mode: string; tags: string[]; clientId: string }) =>
    request<{ ok: true; roomId: string }>('/room/invite', input),

  roomJoin: (input: { roomId: string; account: string; clientId: string }) =>
    request<{ ok: true; room: RoomPublic }>('/room/join', input),

  roomState: (roomId: string, clientId: string) =>
    request<{ ok: true; room: RoomPublic; role: 'host' | 'guest' | 'none' }>(
      `/room/state?roomId=${encodeURIComponent(roomId)}&clientId=${encodeURIComponent(clientId)}`,
    ),

  roomLeave: (input: { roomId: string; clientId: string }) => request<{ ok: true }>('/room/leave', input),

  queueJoin: (input: { mode: string; account: string; clientId: string }) =>
    request<{ ok: true; roomId?: string; waiting?: boolean }>('/queue', input),

  queueLeave: (input: { mode: string; clientId: string }) => request<{ ok: true }>('/queue/leave', input),

  presence: (input: { account: string; clientId: string; mode: 'chill' | 'stretch' | null; topic?: string }) =>
    request<{ ok: true; online: { account: string; level: string }[] }>('/presence', input),

  inviteSend: (input: {
    fromAccount: string
    fromClientId: string
    toAccount: string
    mode: string
    topic?: string
  }) => request<{ ok: true; roomId: string; inviteId: string }>('/invite', input),

  invites: (account: string) =>
    request<{ ok: true; invites: { id: string; from: string; roomId: string; mode: string; tags: string[] }[] }>(
      `/invites?account=${encodeURIComponent(account)}`,
    ),

  inviteRespond: (input: { inviteId: string; account: string; clientId: string; accept: boolean }) =>
    request<{ ok: true; accepted: boolean; roomId?: string }>('/invite/respond', input),

  roomCreate: (input: { account: string; clientId: string; mode?: string; topic?: string }) =>
    request<{ ok: true; roomId: string }>('/room/create', input),

  saveTranscript: (input: { account: string; roomId: string; mode: string; text: string }) =>
    request<{ ok: true }>('/transcript', input),

  aiStatus: () => request<{ ok: true; enabled: boolean }>('/ai/status'),

  ice: () => request<{ ok: true; iceServers: RTCIceServer[]; turn: boolean }>('/ice'),

  aiSession: (input: { account: string; topic: string; mode: string; social: string }) =>
    request<{ ok: true; sessionId: string; greeting: string; persona: string; aiEnabled: boolean }>(
      '/ai/session',
      input,
    ),

  aiChat: (input: { sessionId: string; message: string }) =>
    request<{ ok: true; reply: string }>('/ai/chat', input),

  aiReview: (input: { account?: string; sessionId?: string; topic: string; transcript: string }) =>
    request<{ ok: true; strength: string; improvement: string }>('/ai/review', input),

  friends: (account: string) =>
    request<{ ok: true; friends: FriendCard[]; incoming: FriendCard[]; outgoing: FriendCard[] }>(
      `/friends?account=${encodeURIComponent(account)}`,
    ),

  friendRequest: (input: { account: string; target: string }) =>
    request<{ ok: true; accepted: boolean }>('/friends/request', input),

  friendRespond: (input: { account: string; from: string; accept: boolean }) =>
    request<{ ok: true; accepted: boolean }>('/friends/respond', input),

  friendRemove: (input: { account: string; friend: string }) => request<{ ok: true }>('/friends/remove', input),

  friendSearch: (q: string, account: string) =>
    request<{ ok: true; users: FriendCard[] }>(
      `/friends/search?q=${encodeURIComponent(q)}&account=${encodeURIComponent(account)}`,
    ),

  userView: (account: string, viewer: string) =>
    request<{ ok: true; user: FriendCard; isFriend: boolean; peer: PeerSummary }>(
      `/users/view?account=${encodeURIComponent(account)}&viewer=${encodeURIComponent(viewer)}`,
    ),

  peerReview: (input: {
    from: string
    to: string
    roomId: string
    fluency: number
    pronunciation: number
    vocabulary: number
    content: number
    comment: string
  }) => request<{ ok: true }>('/peer-review', input),

  peerLatest: (to: string, from: string) =>
    request<{
      ok: true
      review: {
        from_account: string
        to_account: string
        fluency: number
        pronunciation: number
        vocabulary: number
        content: number
        comment: string
        created_at: number
      } | null
    }>(`/peer-review/latest?to=${encodeURIComponent(to)}&from=${encodeURIComponent(from)}`),

  messages: (account: string, withWho: string) =>
    request<{
      ok: true
      messages: { id: number; from_account: string; to_account: string; text: string; created_at: number }[]
    }>(`/messages?account=${encodeURIComponent(account)}&with=${encodeURIComponent(withWho)}`),

  sendMessage: (input: { from: string; to: string; text: string }) => request<{ ok: true }>('/messages', input),

  feed: (account: string, opts: { topic?: string; friends?: boolean; offset?: number } = {}) =>
    request<{ ok: true; posts: FeedPost[]; topics: { topic: string; c: number }[]; offset: number }>(
      `/feed?account=${encodeURIComponent(account)}&topic=${encodeURIComponent(opts.topic ?? '')}&friends=${
        opts.friends ? '1' : '0'
      }&offset=${opts.offset ?? 0}`,
    ),

  createPost: (input: {
    account: string
    kind: 'voice' | 'quote'
    topic: string
    text?: string
    audio?: string
    duration?: number
  }) => request<{ ok: true; postId: number }>('/posts', input),

  likePost: (postId: number, account: string) =>
    request<{ ok: true; liked: boolean; likes: number }>('/posts/like', { postId, account }),

  deletePost: (postId: number, account: string) => request<{ ok: true }>('/posts/delete', { postId, account }),

  commentPost: (input: { postId: number; account: string; text: string }) =>
    request<{ ok: true }>('/posts/comment', input),

  signalSend: (input: { roomId: string; from: string; kind: string; data: unknown }) =>
    request<{ ok: true; seq: number }>('/signal', input),

  signalPoll: (roomId: string, since: number) =>
    request<{ ok: true; seq: number; messages: SignalMessage[] }>(
      `/signal?roomId=${encodeURIComponent(roomId)}&since=${since}`,
    ),
}
