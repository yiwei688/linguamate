import './ai.css'
import { api } from './api'
import { currentUser } from './auth'

const $ = <T extends HTMLElement>(sel: string): T => document.querySelector<T>(sel)!

const STARTED_KEY = 'lm.ai.start'

type StartInfo = { mode: 'chill' | 'stretch'; topic: string }

type SpeechRecognitionLike = {
  lang: string
  continuous: boolean
  interimResults: boolean
  start: () => void
  stop: () => void
  onresult: ((event: unknown) => void) | null
  onend: (() => void) | null
  onerror: ((event: unknown) => void) | null
}

function readStart(): StartInfo {
  try {
    const raw = sessionStorage.getItem(STARTED_KEY)
    if (raw) return JSON.parse(raw) as StartInfo
  } catch {
    // 忽略
  }
  return { mode: 'chill', topic: '最近一件让你开心的小事' }
}

export function aiView(): string {
  const me = currentUser()
  const start = readStart()
  return `<div class="ai-shell">
    <div class="ai-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${start.topic}</span>
        <button class="link-quit" id="ai-end" type="button">结束练习</button>
      </div>
    </div>

    <div class="ai-card card">
      <div class="ai-head">
        <b>AI 练习</b>
        <span class="muted" id="ai-status">正在连接…</span>
        <label class="ai-speak"><input type="checkbox" id="ai-tts" checked /> 朗读回复</label>
        <label class="ai-speak"><input type="checkbox" id="ai-handsfree" /> 免提对话</label>
      </div>

      <div class="ai-stream" id="ai-stream"></div>

      <div class="ai-input" id="ai-hold-row">
        <button class="mic-hold" id="ai-mic" type="button">🎤 按住说话</button>
        <button class="link" id="ai-mode" type="button">改用打字</button>
      </div>

      <div class="ai-input" id="ai-listen-row" hidden>
        <button class="mic-hold on" id="ai-pause" type="button">🔴 正在听……点这里暂停免提</button>
      </div>

      <div class="ai-input" id="ai-text-row" hidden>
        <input id="ai-text" placeholder="用英文说点什么，回车发送" autocomplete="off" />
        <button class="btn sm" id="ai-send" type="button">发送</button>
      </div>

      <p class="ai-hint" id="ai-hint">按住麦克风说话，松开自动发送；说错了松开后重来。</p>
      <p class="err" id="ai-err" hidden></p>
      <p class="ai-note">${me ? '' : '未登录'}</p>
    </div>

    <div class="mask" id="ai-review-mask" hidden>
      <div class="modal prep-modal">
        <button class="modal-x" id="ai-review-close" type="button" aria-label="关闭">×</button>
        <h3>本次练习小结</h3>
        <p class="summary-meta" id="ai-sum-meta"></p>
        <div class="ai-review" id="ai-review-box"></div>
        <p class="prep-tip" id="ai-review-tip">文字记录已保存，点右上角 × 返回大厅。</p>
      </div>
    </div>
  </div>`
}

export function mountAi(): void {
  const me = currentUser()
  if (!me) {
    location.hash = '#/login'
    return
  }

  const start = readStart()
  const stream = $<HTMLDivElement>('#ai-stream')
  const input = $<HTMLInputElement>('#ai-text')
  const sendBtn = $<HTMLButtonElement>('#ai-send')
  const err = $<HTMLParagraphElement>('#ai-err')
  const statusEl = $<HTMLSpanElement>('#ai-status')
  const ttsBox = $<HTMLInputElement>('#ai-tts')
  const micBtn = $<HTMLButtonElement>('#ai-mic')
  const holdRow = $<HTMLDivElement>('#ai-hold-row')
  const textRow = $<HTMLDivElement>('#ai-text-row')
  const hint = $<HTMLParagraphElement>('#ai-hint')

  let sessionId = ''
  let persona = 'AI 语伴'
  let busy = false
  const transcript: string[] = []

  /* ---------- 朗读 ---------- */
  let preferredVoice: SpeechSynthesisVoice | null = null
  const pickVoice = (): void => {
    try {
      const english = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'))
      preferredVoice = english.find((v) => !/online|natural/i.test(v.name)) ?? english[0] ?? null
    } catch {
      preferredVoice = null
    }
  }
  const speak = (text: string, onEnd?: () => void): void => {
    if (!ttsBox.checked) {
      onEnd?.()
      return
    }
    try {
      speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = 'en-US'
      u.rate = 0.92
      if (preferredVoice) u.voice = preferredVoice
      if (onEnd) u.onend = () => onEnd()
      window.setTimeout(() => {
        try {
          speechSynthesis.speak(u)
        } catch {
          onEnd?.()
        }
      }, 20)
    } catch {
      onEnd?.()
    }
  }
  pickVoice()
  try {
    speechSynthesis.onvoiceschanged = pickVoice
    const warm = new SpeechSynthesisUtterance(' ')
    warm.volume = 0
    speechSynthesis.speak(warm)
    window.setTimeout(() => speechSynthesis.cancel(), 30)
  } catch {
    // 忽略
  }

  const addRow = (text: string, self: boolean): void => {
    const row = document.createElement('div')
    row.className = `ai-msg ${self ? 'self' : ''}`
    row.innerHTML = `<div class="ai-bub"></div>`
    const bub = row.querySelector<HTMLDivElement>('.ai-bub')!
    bub.textContent = text
    stream.appendChild(row)
    stream.scrollTop = stream.scrollHeight
    transcript.push(`${self ? '我' : persona}：${text}`)
  }

  const showErr = (text: string): void => {
    err.textContent = text
    err.hidden = false
  }

  const startSession = async (): Promise<void> => {
    const social = me.tags.find((t) => ['破冰者', '慢热型', '倾听者'].includes(t)) ?? ''
    const res = await api.aiSession({ account: me.account, topic: start.topic, mode: start.mode, social })
    if (!res.ok) {
      statusEl.textContent = '启动失败'
      showErr(res.error)
      return
    }
    sessionId = res.data.sessionId
    persona = res.data.persona
    statusEl.textContent = `AI 语伴：${persona} · ${res.data.aiEnabled ? '已连接（DeepSeek）' : '本地规则版'}`
    addRow(res.data.greeting, false)
    speak(res.data.greeting)
  }

  /* ---------- 发送（打字和语音共用） ---------- */
  const sendMessage = async (text: string): Promise<void> => {
    const content = text.trim()
    if (!content || !sessionId || busy) return
    if (busy) return
    busy = true
    err.hidden = true
    addRow(content, true)
    statusEl.textContent = '对方正在思考…'
    const res = await api.aiChat({ sessionId, message: content })
    busy = false
    if (!res.ok) {
      statusEl.textContent = `AI 语伴：${persona}`
      showErr(res.error)
      return
    }
    statusEl.textContent = `AI 语伴：${persona}`
    addRow(res.data.reply, false)
    speak(res.data.reply, () => {
      if (handsFree) window.setTimeout(() => void startListening(), 400)
    })
  }

  sendBtn.onclick = () => {
    const text = input.value
    input.value = ''
    void sendMessage(text)
  }
  input.onkeydown = (e) => {
    if (e.key === 'Enter') sendBtn.click()
  }

  /* ---------- 按住说话 ---------- */
  const recognitionCtor = (
    window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike
      webkitSpeechRecognition?: new () => SpeechRecognitionLike
    }
  ).SpeechRecognition ??
    (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition

  let rec: SpeechRecognitionLike | null = null
  let holding = false
  let collected = ''

  const startHold = (): void => {
    if (holding || busy) return
    if (!recognitionCtor) {
      showErr('这个浏览器不支持语音识别，点「改用打字」')
      return
    }
    collected = ''
    holding = true
    micBtn.classList.add('rec')
    micBtn.textContent = '🎤 松开结束'
    hint.textContent = '正在听……松开鼠标就发送'
    try {
      const r = new recognitionCtor()
      r.lang = 'en-US'
      r.continuous = true
      r.interimResults = true
      r.onresult = (event: unknown) => {
        const e = event as {
          resultIndex: number
          results: { length: number; [i: number]: { 0: { transcript: string }; isFinal: boolean } }
        }
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const result = e.results[i]
          if (result.isFinal) collected = `${collected} ${result[0].transcript}`.trim()
        }
      }
      r.onerror = () => {
        showErr('语音识别出错了，点「改用打字」继续')
      }
      r.onend = () => {
        if (holding) {
          // 用户还没松手但引擎自己结束了，静默忽略
        }
      }
      r.start()
      rec = r
    } catch {
      holding = false
      micBtn.classList.remove('rec')
      micBtn.textContent = '🎤 按住说话'
      showErr('打不开语音识别，点「改用打字」')
    }
  }

  const stopHold = async (): Promise<void> => {
    if (!holding) return
    holding = false
    micBtn.classList.remove('rec')
    micBtn.textContent = '🎤 按住说话'
    hint.textContent = '按住麦克风说话，松开自动发送；说错了松开后重来。'
    try {
      rec?.stop()
    } catch {
      // 忽略
    }
    rec = null
    // 等最后的识别结果落定
    await new Promise((r) => setTimeout(r, 350))
    const text = collected.trim()
    collected = ''
    if (!text) {
      showErr('没听清，再说一次或点「改用打字」')
      return
    }
    await sendMessage(text)
  }

  micBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault()
    micBtn.setPointerCapture?.(e.pointerId)
    startHold()
  })
  micBtn.addEventListener('pointerup', () => void stopHold())
  micBtn.addEventListener('pointercancel', () => void stopHold())
  micBtn.addEventListener('pointerleave', () => void stopHold())

  /* ---------- 免提整段对话：说完停 1 秒自动发，AI 说完自动接着听 ---------- */
  let handsFree = false
  let listening = false
  let micStream: MediaStream | null = null
  let audioCtx: AudioContext | null = null
  let vadTimer: number | undefined
  let listenText = ''

  const listenRow = $<HTMLDivElement>('#ai-listen-row')
  const pauseBtn = $<HTMLButtonElement>('#ai-pause')
  const handsFreeBox = $<HTMLInputElement>('#ai-handsfree')

  const ensureMic = async (): Promise<boolean> => {
    if (micStream) return true
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true })
      return true
    } catch {
      showErr('打不开麦克风：检查浏览器权限')
      return false
    }
  }

  const stopListening = async (send: boolean): Promise<void> => {
    if (!listening) return
    listening = false
    window.clearInterval(vadTimer)
    try {
      rec?.stop()
    } catch {
      // 忽略
    }
    rec = null
    listenRow.hidden = true
    if (handsFree) holdRow.hidden = true
    else holdRow.hidden = false
    hint.textContent = send ? '正在发送…' : '免提已暂停，勾选「免提对话」继续。'
    await new Promise((r) => setTimeout(r, 380))
    const text = listenText.trim()
    listenText = ''
    if (!send) return
    if (!text) {
      hint.textContent = '没听清，再说一次'
      if (handsFree) window.setTimeout(() => void startListening(), 700)
      return
    }
    await sendMessage(text)
    if (handsFree && !ttsBox.checked) window.setTimeout(() => void startListening(), 500)
  }

  const startListening = async (): Promise<void> => {
    if (listening || busy || !sessionId) return
    if (!(await ensureMic())) return
    if (!recognitionCtor) {
      showErr('这个浏览器不支持语音识别，点「改用打字」')
      return
    }

    listening = true
    listenText = ''
    holdRow.hidden = true
    listenRow.hidden = false
    hint.textContent = '正在听……说完停 1 秒会自动发送'

    try {
      const r = new recognitionCtor()
      r.lang = 'en-US'
      r.continuous = true
      r.interimResults = true
      r.onresult = (event: unknown) => {
        const e = event as {
          resultIndex: number
          results: { length: number; [i: number]: { 0: { transcript: string }; isFinal: boolean } }
        }
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const result = e.results[i]
          if (result.isFinal) listenText = `${listenText} ${result[0].transcript}`.trim()
        }
      }
      r.onerror = () => {
        showErr('语音识别出错了，可以点「改用打字」')
      }
      r.start()
      rec = r
    } catch {
      await stopListening(false)
      return
    }

    try {
      audioCtx = audioCtx ?? new AudioContext()
      const src = audioCtx.createMediaStreamSource(micStream!)
      const an = audioCtx.createAnalyser()
      an.fftSize = 512
      src.connect(an)
      const buf = new Float32Array(an.fftSize)
      let sawSpeech = false
      let lastLoud = Date.now()
      vadTimer = window.setInterval(() => {
        an.getFloatTimeDomainData(buf)
        let sum = 0
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i]
        const rms = Math.sqrt(sum / buf.length)
        const now = Date.now()
        if (rms > 0.025) {
          sawSpeech = true
          lastLoud = now
        }
        if (sawSpeech && now - lastLoud > 1200) void stopListening(true)
      }, 100)
    } catch {
      // 没有分析器也能用：手动点暂停
    }
  }

  handsFreeBox.onchange = () => {
    handsFree = handsFreeBox.checked
    if (handsFree) {
      void startListening()
    } else {
      void stopListening(false)
    }
  }

  pauseBtn.onclick = () => {
    handsFreeBox.checked = false
    handsFree = false
    void stopListening(false)
  }

  window.addEventListener('hashchange', () => {
    handsFree = false
    window.clearInterval(vadTimer)
    try {
      rec?.stop()
    } catch {
      // 忽略
    }
    micStream?.getTracks().forEach((t) => t.stop())
    micStream = null
    if (audioCtx) void audioCtx.close().catch(() => undefined)
    audioCtx = null
  })

  let spaceHeld = false
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !textRow.hidden && (e.target as HTMLElement)?.tagName !== 'INPUT') {
      e.preventDefault()
      if (!spaceHeld) {
        spaceHeld = true
        startHold()
      }
    }
  })
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space' && spaceHeld) {
      spaceHeld = false
      void stopHold()
    }
  })

  /* ---------- 打字/语音切换 ---------- */
  const modeBtn = $<HTMLButtonElement>('#ai-mode')
  const setMode = (text: boolean): void => {
    textRow.hidden = !text
    holdRow.hidden = text
    modeBtn.textContent = text ? '改用语音' : '改用打字'
    hint.textContent = text
      ? '打字模式：回车发送。点「改用语音」切回麦克风。'
      : '按住麦克风说话，松开自动发送；说错了松开后重来。'
    if (text) input.focus()
  }
  modeBtn.onclick = () => setMode(textRow.hidden)

  /* ---------- 结束：评语卡片（阻塞式，右上角 × 退出） ---------- */
  const reviewMask = $<HTMLDivElement>('#ai-review-mask')
  const reviewBox = $<HTMLDivElement>('#ai-review-box')
  const sumMeta = $<HTMLParagraphElement>('#ai-sum-meta')
  const reviewTip = $<HTMLParagraphElement>('#ai-review-tip')

  $<HTMLButtonElement>('#ai-review-close').onclick = () => {
    location.hash = '#/app'
  }

  const fillReview = (strength: string, improvement: string): void => {
    reviewBox.innerHTML = `<div><b>优点</b><span></span></div><div><b>改进</b><span></span></div>`
    const spans = reviewBox.querySelectorAll('span')
    spans[0].textContent = strength
    spans[1].textContent = improvement
  }

  $<HTMLButtonElement>('#ai-end').onclick = async () => {
    if (!reviewMask.hidden) return
    if (!sessionId) {
      location.hash = '#/app'
      return
    }
    const btn = $<HTMLButtonElement>('#ai-end')
    btn.disabled = true
    statusEl.textContent = '正在生成评语…'

    const mine = transcript.filter((line) => line.startsWith('我：')).length
    sumMeta.textContent = `话题：${start.topic} · 你说 ${mine} 句`
    fillReview('正在生成…', '正在生成…')

    const res = await api.aiReview({
      account: me.account,
      sessionId,
      topic: start.topic,
      transcript: transcript.join('\n'),
    })
    if (res.ok) {
      fillReview(res.data.strength, res.data.improvement)
      reviewTip.textContent = '文字记录已保存，点右上角 × 返回大厅。'
    } else {
      fillReview('这次评语没生成出来。', res.error)
      reviewTip.textContent = '点右上角 × 返回大厅。'
    }

    reviewMask.hidden = false
    statusEl.textContent = '已结束'
    btn.disabled = false

    if (transcript.length > 0) {
      void api.saveTranscript({
        account: me.account,
        roomId: sessionId,
        mode: start.mode,
        text: transcript.join('\n'),
      })
    }
  }

  void startSession()
}
