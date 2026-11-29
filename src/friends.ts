import './friends.css'
import { api, type FriendCard, type PeerSummary } from './api'
import { currentUser } from './auth'
import { clientId } from './client'
import { onLeave } from './lifecycle'

const $ = <T extends HTMLElement>(sel: string): T => document.querySelector<T>(sel)!

const esc = (s: string): string =>
  s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c] ?? c)

function stars(n: number): string {
  const full = Math.round(n)
  return `${'★'.repeat(full)}${'☆'.repeat(Math.max(0, 5 - full))}`
}

function fmtTime(at: number): string {
  const d = new Date(at)
  const pad = (v: number): string => String(v).padStart(2, '0')
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function friendsView(): string {
  const me = currentUser()
  return `<div class="friends-shell">
    <div class="friends-top">
      <div class="brand"><span class="logo">L</span>LinguaMate</div>
      <div class="top-actions">
        <span class="muted">${me?.account ?? ''}</span>
        <a class="link-quit" href="#/app">回大厅</a>
        <a class="link-quit" href="#/me">我的</a>
      </div>
    </div>

    <section class="card" id="fr-requests" hidden></section>

    <section class="card">
      <h2>加好友</h2>
      <p class="sub">输入对方的账号（和你一样，注册时用的那个名字）</p>
      <div class="fr-search">
        <input id="fr-q" placeholder="对方账号，比如 demo" autocomplete="off" />
        <button class="btn sm" id="fr-go" type="button">搜索</button>
      </div>
      <div id="fr-results"></div>
    </section>

    <section class="card">
      <h2>我的好友 <span class="fr-count" id="fr-count"></span></h2>
      <div id="fr-list"></div>
    </section>

    <div class="mask" id="fr-view-mask" hidden>
      <div class="modal fr-modal">
        <button class="modal-x" id="fr-view-close" type="button" aria-label="关闭">×</button>
        <div id="fr-view-body"></div>
      </div>
    </div>

    <div class="mask" id="fr-chat-mask" hidden>
      <div class="modal fr-chat">
        <button class="modal-x" id="fr-chat-close" type="button" aria-label="关闭">×</button>
        <h3 id="fr-chat-title">私信</h3>
        <div class="chat-list" id="fr-chat-list"></div>
        <div class="chat-input">
          <input id="fr-chat-text" placeholder="写一句话，回车发送" maxlength="500" />
          <button class="btn sm" id="fr-chat-send" type="button">发送</button>
        </div>
        <p class="chat-hint">离线消息：对方下次打开页面才会看到（刷新才更新）。</p>
      </div>
    </div>
  </div>`
}

export function mountFriends(): void {
  const me = currentUser()
  if (!me) {
    location.hash = '#/login'
    return
  }

  const requestsEl = $<HTMLElement>('#fr-requests')
  const listEl = $<HTMLElement>('#fr-list')
  const countEl = $<HTMLSpanElement>('#fr-count')
  const resultsEl = $<HTMLElement>('#fr-results')
  const qInput = $<HTMLInputElement>('#fr-q')

  const viewMask = $<HTMLDivElement>('#fr-view-mask')
  const viewBody = $<HTMLDivElement>('#fr-view-body')
  const chatMask = $<HTMLDivElement>('#fr-chat-mask')
  const chatTitle = $<HTMLHeadingElement>('#fr-chat-title')
  const chatList = $<HTMLDivElement>('#fr-chat-list')
  const chatText = $<HTMLInputElement>('#fr-chat-text')

  let chatWith = ''
  let chatTimer: number | undefined

  const cardHtml = (u: FriendCard, actions: string): string => `
    <div class="fr-item">
      <div class="fr-ava">${esc(u.account[0] ?? '?')}</div>
      <div class="fr-main">
        <div class="fr-name">
          ${esc(u.account)} <span class="level-badge">${esc(u.level)}</span>
          ${u.unread ? `<span class="badge-new">${u.unread} 条新私信</span>` : ''}
        </div>
        <div class="fr-tags">${u.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="fr-meta">${u.sessions} 次练习 · ${u.minutes} 分钟</div>
      </div>
      <div class="fr-actions">${actions}</div>
    </div>`

  const toast = (text: string): void => {
    const el = document.createElement('div')
    el.className = 'toast'
    el.textContent = text
    document.body.appendChild(el)
    window.setTimeout(() => {
      el.classList.add('gone')
      window.setTimeout(() => el.remove(), 300)
    }, 3600)
  }

  let lastUnread = 0
  let firstLoad = true

  const load = async (): Promise<void> => {
    const res = await api.friends(me.account)
    if (!res.ok) {
      listEl.innerHTML = `<div class="empty-box">${res.error}</div>`
      return
    }
    const { friends, incoming } = res.data
    countEl.textContent = friends.length ? `${friends.length} 位` : ''

    const totalUnread = friends.reduce((s, f) => s + (f.unread ?? 0), 0)
    if (totalUnread > lastUnread && !firstLoad) {
      toast(`你有 ${totalUnread} 条新私信`)
    } else if (totalUnread > 0 && firstLoad) {
      toast(`有 ${totalUnread} 条未读私信`)
    }
    lastUnread = totalUnread
    firstLoad = false

    if (incoming.length) {
      requestsEl.hidden = false
      requestsEl.innerHTML = `<h2>好友请求</h2>${incoming
        .map((u) =>
          cardHtml(
            u,
            `<button class="btn sm" data-accept="${esc(u.account)}" type="button">接受</button>
             <button class="btn ghost sm" data-reject="${esc(u.account)}" type="button">拒绝</button>`,
          ),
        )
        .join('')}`
      requestsEl.querySelectorAll<HTMLButtonElement>('[data-accept]').forEach((btn) => {
        btn.onclick = async () => {
          await api.friendRespond({ account: me.account, from: btn.dataset.accept ?? '', accept: true })
          void load()
        }
      })
      requestsEl.querySelectorAll<HTMLButtonElement>('[data-reject]').forEach((btn) => {
        btn.onclick = async () => {
          await api.friendRespond({ account: me.account, from: btn.dataset.reject ?? '', accept: false })
          void load()
        }
      })
    } else {
      requestsEl.hidden = true
      requestsEl.innerHTML = ''
    }

    if (friends.length === 0) {
      listEl.innerHTML = '<div class="empty-box">还没有好友。练完一次可以一键加对方，也能在上面搜账号。</div>'
      return
    }

    listEl.innerHTML = friends
      .map((u) =>
        cardHtml(
          u,
          `<button class="btn ghost sm" data-view="${esc(u.account)}" type="button">资料</button>
           <button class="btn ghost sm" data-chat="${esc(u.account)}" type="button">私信</button>
           <button class="btn sm" data-invite="${esc(u.account)}" type="button">邀约</button>`,
        ),
      )
      .join('')

    listEl.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((btn) => {
      btn.onclick = () => void openProfile(btn.dataset.view ?? '')
    })
    listEl.querySelectorAll<HTMLButtonElement>('[data-chat]').forEach((btn) => {
      btn.onclick = () => void openChat(btn.dataset.chat ?? '')
    })
    listEl.querySelectorAll<HTMLButtonElement>('[data-invite]').forEach((btn) => {
      btn.onclick = () => void invite(btn.dataset.invite ?? '')
    })
  }

  const invite = async (target: string): Promise<void> => {
    const res = await api.roomInvite({
      account: me.account,
      partner: target,
      mode: 'chill',
      tags: me.tags,
      clientId: clientId(),
    })
    if (!res.ok) {
      alert(res.error)
      return
    }
    location.hash = '#/wait/' + res.data.roomId
  }

  const openProfile = async (target: string): Promise<void> => {
    viewBody.innerHTML = '<p class="muted">正在加载…</p>'
    viewMask.hidden = false
    const res = await api.userView(target, me.account)
    if (!res.ok) {
      viewBody.innerHTML = `<p class="err">${res.error}</p>`
      return
    }
    const u = res.data.user
    const peer: PeerSummary = res.data.peer
    const avgRows = [
      ['流利度', peer.avg.fluency],
      ['发音', peer.avg.pronunciation],
      ['词汇', peer.avg.vocabulary],
      ['内容', peer.avg.content],
    ] as const

    viewBody.innerHTML = `
      <div class="pv-head">
        <div class="fr-ava big">${esc(u.account[0] ?? '?')}</div>
        <div>
          <h3>${esc(u.account)} <span class="level-badge">${esc(u.level)}</span></h3>
          <div class="fr-tags">${u.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <p class="muted">${u.sessions} 次练习 · ${u.minutes} 分钟</p>
        </div>
      </div>

      <div class="pv-peer">
        <h4>同伴互评 ${peer.count ? `（${peer.count} 份）` : ''}</h4>
        ${
          peer.count
            ? avgRows
                .map(
                  ([label, value]) =>
                    `<div class="pv-row"><span>${label}</span><span class="pv-stars">${stars(value)}</span></div>`,
                )
                .join('')
            : '<p class="muted">还没有人评价过 TA。</p>'
        }
        ${peer.comments
          .map(
            (c) =>
              `<p class="pv-comment">「${esc(c.comment)}」 · ${esc(c.from_account)} · ${fmtTime(c.created_at)}</p>`,
          )
          .join('')}
      </div>

      <div class="pv-actions">
        ${res.data.isFriend ? '' : `<button class="btn sm" id="pv-add" type="button">加为好友</button>`}
        <button class="btn ghost sm" id="pv-chat" type="button">私信</button>
        <button class="btn ghost sm" id="pv-invite" type="button">邀约练习</button>
      </div>`

    const addBtn = document.querySelector<HTMLButtonElement>('#pv-add')
    if (addBtn) {
      addBtn.onclick = async () => {
        const r = await api.friendRequest({ account: me.account, target: u.account })
        addBtn.textContent = r.ok ? (r.data.accepted ? '已成为好友' : '请求已发出') : '发送失败'
        addBtn.disabled = true
        void load()
      }
    }
    $<HTMLButtonElement>('#pv-chat').onclick = () => {
      viewMask.hidden = true
      void openChat(u.account)
    }
    $<HTMLButtonElement>('#pv-invite').onclick = () => void invite(u.account)
  }

  const renderChat = (list: { from_account: string; text: string; created_at: number }[]): void => {
    chatList.innerHTML =
      list.length === 0
        ? '<p class="muted">还没有消息，打个招呼吧。</p>'
        : list
            .map(
              (m) =>
                `<div class="chat-row ${m.from_account === me.account ? 'self' : ''}">
                   <div class="chat-bub">${esc(m.text)}</div>
                   <span class="chat-time">${fmtTime(m.created_at)}</span>
                 </div>`,
            )
            .join('')
    chatList.scrollTop = chatList.scrollHeight
  }

  const loadChat = async (): Promise<void> => {
    const res = await api.messages(me.account, chatWith)
    if (res.ok) renderChat(res.data.messages)
  }

  const openChat = async (target: string): Promise<void> => {
    chatWith = target
    chatTitle.textContent = `与 ${target} 的私信`
    chatMask.hidden = false
    chatList.innerHTML = '<p class="muted">正在加载…</p>'
    await loadChat()
    window.clearInterval(chatTimer)
    chatTimer = window.setInterval(() => void loadChat(), 3000)
    chatText.focus()
  }

  const sendChat = async (): Promise<void> => {
    const text = chatText.value.trim()
    if (!text || !chatWith) return
    chatText.value = ''
    const res = await api.sendMessage({ from: me.account, to: chatWith, text })
    if (res.ok) await loadChat()
  }

  $<HTMLButtonElement>('#fr-chat-send').onclick = () => void sendChat()
  chatText.onkeydown = (e) => {
    if (e.key === 'Enter') void sendChat()
  }
  $<HTMLButtonElement>('#fr-chat-close').onclick = () => {
    window.clearInterval(chatTimer)
    chatMask.hidden = true
  }
  $<HTMLButtonElement>('#fr-view-close').onclick = () => {
    viewMask.hidden = true
  }

  const search = async (): Promise<void> => {
    const q = qInput.value.trim()
    if (!q) {
      resultsEl.innerHTML = ''
      return
    }
    resultsEl.innerHTML = '<p class="muted">搜索中…</p>'
    const res = await api.friendSearch(q, me.account)
    if (!res.ok) {
      resultsEl.innerHTML = `<div class="empty-box">${res.error}</div>`
      return
    }
    if (res.data.users.length === 0) {
      resultsEl.innerHTML = '<div class="empty-box">没找到这个账号</div>'
      return
    }

    resultsEl.innerHTML = res.data.users
      .map((u) => {
        const action =
          u.state === 'friend'
            ? '<span class="muted">已是好友</span>'
            : u.state === 'outgoing'
              ? '<span class="muted">等待对方确认</span>'
              : u.state === 'incoming'
                ? `<button class="btn sm" data-accept-search="${esc(u.account)}" type="button">接受请求</button>`
                : `<button class="btn sm" data-add="${esc(u.account)}" type="button">加好友</button>`
        return cardHtml(u, `${action}<button class="btn ghost sm" data-view="${esc(u.account)}" type="button">资料</button>`)
      })
      .join('')

    resultsEl.querySelectorAll<HTMLButtonElement>('[data-add]').forEach((btn) => {
      btn.onclick = async () => {
        const r = await api.friendRequest({ account: me.account, target: btn.dataset.add ?? '' })
        btn.textContent = r.ok ? (r.data.accepted ? '已成为好友' : '已发出') : '失败'
        btn.disabled = true
        void load()
      }
    })
    resultsEl.querySelectorAll<HTMLButtonElement>('[data-accept-search]').forEach((btn) => {
      btn.onclick = async () => {
        await api.friendRespond({ account: me.account, from: btn.dataset.acceptSearch ?? '', accept: true })
        void search()
        void load()
      }
    })
    resultsEl.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((btn) => {
      btn.onclick = () => void openProfile(btn.dataset.view ?? '')
    })
  }

  $<HTMLButtonElement>('#fr-go').onclick = () => void search()
  qInput.onkeydown = (e) => {
    if (e.key === 'Enter') void search()
  }

  void load()
  // 每 5 秒刷一次：对方发来的私信不用手动刷新也能看到提示
  const refresh = window.setInterval(() => void load(), 5000)
  onLeave(() => window.clearInterval(refresh))
}
