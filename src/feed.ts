import './feed.css'
import { api, type FeedPost } from './api'
import { currentUser } from './auth'
import { TOPIC_CARDS } from './topics'

const $ = <T extends HTMLElement>(sel: string): T => document.querySelector<T>(sel)!

const esc = (s: string): string =>
  s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c] ?? c)

function fmtTime(at: number): string {
  const d = new Date(at)
  const pad = (v: number): string => String(v).padStart(2, '0')
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

const TOPICS = Object.keys(TOPIC_CARDS)

export function feedView(): string {
  const me = currentUser()
  return `<div class="feed-shell">
    <div class="feed-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${me?.account ?? ''}</span>
        <a class="link-quit" href="#/app">回大厅</a>
        <a class="link-quit" href="#/friends">好友</a>
      </div>
    </div>

    <section class="card composer">
      <div class="composer-tabs">
        <button class="tab on" data-tab="voice" type="button">语音片段</button>
        <button class="tab" data-tab="quote" type="button">文字金句</button>
      </div>

      <div class="composer-topic">
        <label>话题</label>
        <select id="fd-topic">
          ${TOPICS.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}
          <option value="其他">其他</option>
        </select>
        <input class="fd-other" id="fd-other" maxlength="12" placeholder="自己写一个（可留空）" hidden />
      </div>

      <div id="fd-voice">
        <button class="rec-btn" id="fd-rec" type="button">🎤 按住录音（最长 60 秒）</button>
        <p class="composer-hint" id="fd-rec-hint">按住开始，松开结束；到 60 秒会自动停。</p>
        <div class="rec-preview" id="fd-preview" hidden>
          <audio id="fd-audio" controls></audio>
          <button class="btn ghost sm" id="fd-redo" type="button">重录</button>
        </div>
        <input class="fd-caption" id="fd-caption" maxlength="60" placeholder="给这段语音配一句话（可选）" />
      </div>

      <div id="fd-quote" hidden>
        <textarea class="fd-quote-input" id="fd-quote-text" maxlength="200" placeholder="一句英文 + 中文也行，比如：Small steps still count. 小步也算数。"></textarea>
      </div>

      <div class="composer-foot">
        <span class="err" id="fd-err" hidden></span>
        <button class="btn sm" id="fd-post" type="button">发布</button>
      </div>
    </section>

    <section class="card feed-list-card">
      <div class="feed-filters">
        <div class="feed-chips" id="fd-chips"><button class="chip on" data-topic="" type="button">全部</button></div>
        <label class="feed-only"><input type="checkbox" id="fd-only-friends" /> 只看好友</label>
      </div>
      <div id="fd-list"><div class="empty-box">正在加载…</div></div>
      <div class="feed-more"><button class="btn ghost sm" id="fd-more" type="button">看更多</button></div>
    </section>
  </div>`
}

export function mountFeed(): void {
  const me = currentUser()
  if (!me) {
    location.hash = '#/login'
    return
  }

  const listEl = $<HTMLDivElement>('#fd-list')
  const chipsEl = $<HTMLDivElement>('#fd-chips')
  const onlyFriends = $<HTMLInputElement>('#fd-only-friends')
  const errEl = $<HTMLParagraphElement>('#fd-err')
  const recBtn = $<HTMLButtonElement>('#fd-rec')
  const recHint = $<HTMLParagraphElement>('#fd-rec-hint')
  const preview = $<HTMLDivElement>('#fd-preview')
  const audioEl = $<HTMLAudioElement>('#fd-audio')
  const caption = $<HTMLInputElement>('#fd-caption')
  const quoteEl = $<HTMLTextAreaElement>('#fd-quote-text')
  const topicSel = $<HTMLSelectElement>('#fd-topic')
  const otherInput = $<HTMLInputElement>('#fd-other')
  const postBtn = $<HTMLButtonElement>('#fd-post')
  const moreBtn = $<HTMLButtonElement>('#fd-more')

  let tab: 'voice' | 'quote' = 'voice'
  let topic = ''
  let offset = 0
  let voiceData = ''
  let voiceSecs = 0

  /* ---------- 录音 ---------- */
  let recorder: MediaRecorder | null = null
  let chunks: Blob[] = []
  let stream: MediaStream | null = null
  let startedAt = 0
  let tickTimer: number | undefined

  const setErr = (text: string): void => {
    errEl.textContent = text
    errEl.hidden = !text
  }

  const blobToDataUrl = (blob: Blob): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = () => resolve(String(reader.result))
      reader.readAsDataURL(blob)
    })

  const stopRec = async (): Promise<void> => {
    if (!recorder) return
    const rec = recorder
    recorder = null
    window.clearInterval(tickTimer)
    await new Promise<void>((resolve) => {
      rec.onstop = () => resolve()
      try {
        rec.stop()
      } catch {
        resolve()
      }
    })
    stream?.getTracks().forEach((t) => t.stop())
    stream = null
    recBtn.classList.remove('rec')
    recBtn.textContent = '🎤 按住录音（最长 60 秒）'

    const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' })
    if (blob.size < 500) {
      recHint.textContent = '太短了，再按住说一句。'
      return
    }
    voiceSecs = Math.max(1, Math.round((Date.now() - startedAt) / 1000))
    voiceData = await blobToDataUrl(blob)
    audioEl.src = voiceData
    preview.hidden = false
    recHint.textContent = `录好了：${voiceSecs} 秒。可以试听，或点「重录」。`
  }

  const startRec = async (): Promise<void> => {
    if (recorder) return
    setErr('')
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setErr('打不开麦克风：检查浏览器权限')
      return
    }
    chunks = []
    const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : ''
    recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined)
    recorder.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data)
    }
    recorder.start()
    startedAt = Date.now()
    recBtn.classList.add('rec')
    recBtn.textContent = '🔴 松开发布'
    tickTimer = window.setInterval(() => {
      const sec = Math.round((Date.now() - startedAt) / 1000)
      recHint.textContent = `正在录：${sec} 秒（最长 60 秒）`
      if (sec >= 60) void stopRec()
    }, 250)
  }

  recBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault()
    void startRec()
  })
  recBtn.addEventListener('pointerup', () => void stopRec())
  recBtn.addEventListener('pointercancel', () => void stopRec())
  recBtn.addEventListener('pointerleave', () => void stopRec())

  $<HTMLButtonElement>('#fd-redo').onclick = () => {
    voiceData = ''
    voiceSecs = 0
    preview.hidden = true
    audioEl.src = ''
    recHint.textContent = '按住开始，松开结束；到 60 秒会自动停。'
  }

  topicSel.onchange = () => {
    otherInput.hidden = topicSel.value !== '其他'
    if (!otherInput.hidden) otherInput.focus()
  }

  const chosenTopic = (): string => {
    if (topicSel.value !== '其他') return topicSel.value
    return otherInput.value.trim() || '其他'
  }

  /* ---------- 发布 ---------- */
  postBtn.onclick = async () => {
    setErr('')
    const targetTopic = chosenTopic()
    if (tab === 'voice') {
      if (!voiceData) {
        setErr('先按住录音')
        return
      }
      postBtn.disabled = true
      const res = await api.createPost({
        account: me.account,
        kind: 'voice',
        topic: targetTopic,
        text: caption.value.trim(),
        audio: voiceData,
        duration: voiceSecs,
      })
      postBtn.disabled = false
      if (!res.ok) {
        setErr(res.error)
        return
      }
      voiceData = ''
      voiceSecs = 0
      preview.hidden = true
      caption.value = ''
      recHint.textContent = '已发布。再录一条？'
      void load(true)
      return
    }

    const text = quoteEl.value.trim()
    if (!text) {
      setErr('写一句再发')
      return
    }
    postBtn.disabled = true
    const res = await api.createPost({ account: me.account, kind: 'quote', topic: targetTopic, text })
    postBtn.disabled = false
    if (!res.ok) {
      setErr(res.error)
      return
    }
    quoteEl.value = ''
    void load(true)
  }

  /* ---------- 列表 ---------- */
  const postHtml = (p: FeedPost): string => `
    <article class="post" data-post="${p.id}">
      <header class="post-head">
        <span class="post-ava">${esc(p.account[0] ?? '?')}</span>
        <div class="post-who">
          <b>${esc(p.account)}</b>
          <span class="level-badge">${esc(p.authorLevel)}</span>
          <div class="post-meta">${fmtTime(p.at)}${p.topic ? ` · ${esc(p.topic)}` : ''}</div>
        </div>
        ${p.mine ? `<button class="post-del" data-del="${p.id}" type="button">删除</button>` : ''}
      </header>
      ${p.kind === 'voice' ? `<audio class="post-audio" controls src="${esc(p.audio)}"></audio>` : ''}
      ${p.text ? `<p class="post-text">${esc(p.text)}</p>` : ''}
      <footer class="post-foot">
        <button class="like ${p.liked ? 'on' : ''}" data-like="${p.id}" type="button">♥ ${p.likes}</button>
        <span class="post-cmt-count">💬 ${p.comments.length}</span>
        ${p.kind === 'voice' ? `<span class="post-dur">${p.duration} 秒语音</span>` : ''}
      </footer>
      ${
        p.comments.length
          ? `<div class="post-comments">${p.comments
              .map(
                (c) =>
                  `<div class="pc-row"><b>${esc(c.account)}</b><span>${esc(c.text)}</span></div>`,
              )
              .join('')}</div>`
          : ''
      }
      <div class="pc-input">
        <input data-comment="${p.id}" maxlength="200" placeholder="说一句…" />
        <button class="pc-send" data-send="${p.id}" type="button">发送</button>
      </div>
    </article>`

  const bindList = (): void => {
    listEl.querySelectorAll<HTMLButtonElement>('[data-like]').forEach((btn) => {
      btn.onclick = async () => {
        const id = Number(btn.dataset.like)
        const res = await api.likePost(id, me.account)
        if (res.ok) {
          btn.classList.toggle('on', res.data.liked)
          btn.textContent = `♥ ${res.data.likes}`
        }
      }
    })
    listEl.querySelectorAll<HTMLButtonElement>('[data-del]').forEach((btn) => {
      btn.onclick = async () => {
        const id = Number(btn.dataset.del)
        if (!confirm('删掉这条帖子？')) return
        const res = await api.deletePost(id, me.account)
        if (res.ok) void load(true)
        else setErr(res.error)
      }
    })
    listEl.querySelectorAll<HTMLButtonElement>('[data-send]').forEach((btn) => {
      btn.onclick = async () => {
        const postId = Number(btn.dataset.send)
        const input = listEl.querySelector<HTMLInputElement>(`[data-comment="${postId}"]`)
        const text = input?.value.trim() ?? ''
        if (!text) return
        const res = await api.commentPost({ postId, account: me.account, text })
        if (!res.ok) {
          setErr(res.error)
          return
        }
        if (input) input.value = ''
        await load(true)
      }
    })
  }

  const load = async (reset: boolean): Promise<void> => {
    if (reset) offset = 0
    const res = await api.feed(me.account, { topic, friends: onlyFriends.checked, offset })
    if (!res.ok) {
      listEl.innerHTML = `<div class="empty-box">${res.error}</div>`
      moreBtn.hidden = true
      return
    }

    const posts = res.data.posts
    if (reset) listEl.innerHTML = posts.length ? posts.map(postHtml).join('') : '<div class="empty-box">广场还很安静，发第一条吧。</div>'
    else listEl.insertAdjacentHTML('beforeend', posts.map(postHtml).join(''))

    offset += posts.length
    moreBtn.hidden = posts.length < 10
    bindList()

    // 话题筛选按钮：只显示已经有人用过的话题，避免一排空标签
    const allChip = chipsEl.querySelector<HTMLButtonElement>('[data-topic=""]')
    const used = res.data.topics.map((t) => t.topic)
    if (used.length) {
      chipsEl.innerHTML =
        `<button class="chip ${topic ? '' : 'on'}" data-topic="" type="button">全部</button>` +
        res.data.topics
          .map(
            (t) =>
              `<button class="chip ${topic === t.topic ? 'on' : ''}" data-topic="${esc(t.topic)}" type="button">${esc(
                t.topic,
              )} ${t.c}</button>`,
          )
          .join('')
      chipsEl.querySelectorAll<HTMLButtonElement>('.chip').forEach((chip) => {
        chip.onclick = () => {
          topic = chip.dataset.topic ?? ''
          void load(true)
        }
      })
    } else if (allChip) {
      allChip.onclick = () => {
        topic = ''
        void load(true)
      }
    }
  }

  moreBtn.onclick = () => void load(false)
  onlyFriends.onchange = () => void load(true)

  /* ---------- 语音/金句切换 ---------- */
  document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((btn) => {
    btn.onclick = () => {
      tab = btn.dataset.tab === 'quote' ? 'quote' : 'voice'
      document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) => b.classList.toggle('on', b === btn))
      $<HTMLDivElement>('#fd-voice').hidden = tab !== 'voice'
      $<HTMLDivElement>('#fd-quote').hidden = tab !== 'quote'
      setErr('')
    }
  })

  void load(true)
}
