# LinguaMate — Feature Specification

**A web application for English speaking practice with tag-based partner matching, peer-to-peer voice sessions, and a server-side record of every practice.**

- Full service: runs locally with `node:http` + `node:sqlite` (see *Running locally*).
- Public demonstration build: <https://yiwei688.github.io/linguamate/> — static interface preview only, see *Deployment modes*.

---

## 1. Overview

Most speaking-practice products place two strangers in a call with no shared context and no fallback when the conversation stalls. LinguaMate organises the session around three ideas:

1. **Shared context first.** Every learner carries interest tags and a social-preference tag. Discovery is built on overlap rather than randomness.
2. **Two deliberate tracks.** A *Comfort* track pairs learners who share tags; a *Stretch* track deliberately pairs learners whose topics do not overlap, or whose level is higher.
3. **Never an empty screen.** Idle detection surfaces a rescue prompt after eight seconds; the partner list stays visible so a learner can invite someone else.

---

## 2. Typical user flow

```
Register / sign in
      ↓
Matching hall  →  pick a track (Comfort | Stretch)
      ↓
Partner list (real accounts in that track + sample partners)
      ↓
Invite  →  invitee accepts  →  room opens
      ↓
Voice practice (microphone / headset toggles, voice bubbles, idle hints)
      ↓
Session ends  →  one record is written for each participant
      ↓
Personal dashboard  →  history, topic radar, achievements
```

---

## 3. Feature set (implemented)

### 3.1 Accounts

| Item | Behaviour |
| --- | --- |
| Registration | Account (2–20 characters: letters, digits, underscore), password, confirmation, mainland China mobile number, email, and a four-character refreshable captcha |
| Validation | Each field is validated before submission; errors appear inline beneath the form |
| Password storage | `scrypt` hash with a unique random salt per account; plaintext is never stored |
| Sign-in | Account and password; a failed attempt returns “account or password incorrect” |
| Session | The browser remembers which account is signed in; it holds no password |
| Sign-out | Clears the browser session only |

### 3.2 Initial level assessment

| Item | Behaviour |
| --- | --- |
| Format | Read a short passage aloud (45 s limit), then answer two spoken questions (20 s each) |
| Reading accuracy | Recognised words are compared with the passage; the overlap ratio becomes the accuracy score |
| Fluency | Pauses (silence longer than 1.2 s) per minute of speaking |
| Speech rate | Recognised words per minute during the two answers |
| Completion | Whether each answer reached eight seconds |
| Result | Weighted overall (accuracy 35 %, fluency 25 %, rate 20 %, completion 20 %); B2 at 80, B1 at 55, otherwise A2 |
| Model pass | When a DeepSeek key is configured, the recognised text is also scored for grammar, vocabulary and coherence, which then decides the level; the rule score remains as a fallback |
| Profile | Three single/multi-choice questions plus an optional free-text self-description set the learner's tags |
| Fallback | When speech recognition is unavailable, accuracy is omitted and the remaining signals are re-weighted |

### 3.3 Topic preparation before matching

| Item | Behaviour |
| --- | --- |
| Topic choice | Comfort offers a fixed library of five topics; Stretch offers four suggestions derived from the learner's tags |
| Preparation card | Background note, six key words (readable aloud), three sentence patterns, a model answer, pronunciation notes, two questions to ask, and two likely follow-ups |
| Gate | A 20-second timer unlocks *Start*; a *Skip preparation* action is always available |
| Same-topic preference | Learners who chose the same topic are listed first and marked *same topic*; others remain available |
| Room | The chosen topic is carried into the room and shown in the co-pilot panel |

### 3.4 Partner discovery

| Item | Behaviour |
| --- | --- |
| Tracks | **Comfort** — partners sharing at least one tag. **Stretch** — partners with no shared tag, or a higher level |
| Pool | 30 seeded sample partners plus every real account currently in the same track |
| Ordering | Real accounts first, with an *online* badge; sample partners follow |
| Paging | Four cards per page with a *refresh* action; the sample pool rotates fully |
| Presence | A learner appears in a track only after selecting it; presence expires after 12 seconds without a heartbeat |
| Card content | Initial-based avatar, account name, CEFR-style level, tags, and a shared-tag or topic-difference indicator |

### 3.5 Rooms and invitations

| Item | Behaviour |
| --- | --- |
| Create room | Choose Comfort or Stretch, then the room opens with a six-character code |
| Join room | Enter the code; a full room is rejected explicitly |
| Invite | Inviting a real account opens a room and delivers a blocking invitation dialog to the invitee, showing the inviter's tags |
| Invitation handling | Accept joins the room immediately; decline removes the invitation; several invitations are listed and handled one by one |
| Timer | Starts only when both participants are present |
| Departure | If one participant leaves, the other sees a centred notice and can leave with one action |

### 3.6 Voice practice session

| Item | Behaviour |
| --- | --- |
| Audio | WebRTC peer-to-peer; audio never passes through the application server |
| Signalling | Exchanged over HTTP polling every 0.8 s; no WebSocket dependency |
| Microphone | Explicit toggle; permission errors are described in the interface |
| Headset | Explicit toggle, muted by default — no audio is played until it is enabled |
| Voice bubbles | Local loudness detection produces bubbles for both participants; the browser's speech recognition adds the transcript, with a live draft while speaking |
| Idle detection | After eight seconds without speech or bubbles, a rescue sentence appears together with three "what to say next" prompts drawn from the current topic; nothing is read aloud until clicked |
| Timing targets | Target length follows the learner's level (A2 2 min, B1 5 min, B2 10 min); half of it counts as the minimum, and both thresholds produce a banner |
| Topic switching | A manual action, or three stalls within 60 seconds, offers a topic switch which is mirrored to the other participant |
| Speech synthesis | Built-in browser TTS, preferring a local voice for lower latency |
| Transcript saving | On leaving, the learner may save the session transcript; it is stored per participant |
| Session record | Written by the server for **both** participants when a session ends |

### 3.7 Session records

| Rule | Behaviour |
| --- | --- |
| Minimum duration | Sessions under one minute are not recorded |
| Short sessions | One to three minutes are recorded and shown in red in the history |
| Fields | Participant, partner account, duration, track, partner tags, timestamp |
| Consistency | Both participants receive a record from a single server-side operation, so one side cannot be missing |

### 3.8 Personal dashboard

Level and tags; total practice minutes; session count; date of the most recent session; the last twenty sessions grouped by year, each showing date, partner, track and partner tags.

### 3.9 AI practice and feedback

| Item | Behaviour |
| --- | --- |
| Trigger | Offered after fifteen seconds without a human partner, and reachable from the lobby |
| Persona | Derived from the learner's social tag: outgoing (asks lively questions), calm (gives time), or listener (reflects before asking) |
| Input | Hold the microphone to speak and release to send, switch to typing, or enable **hands-free conversation**: the microphone listens continuously, a turn ends after about 1.2 seconds of silence, and listening resumes automatically once the AI has finished speaking |
| Model | DeepSeek chat completions when `DEEPSEEK_API_KEY` is configured; otherwise a local rule-based fallback keeps the flow usable |
| Review | On finishing, a blocking card separates one concrete strength from one concrete improvement, generated from the transcript; the transcript is saved |
| Cost control | Only the last twelve turns are sent as context |

### 3.10 Friends, peer review and messages

| Item | Behaviour |
| --- | --- |
| Adding a friend | Search by account, or one click at the end of a practice session; the other side accepts or declines |
| Friend list | Level, tags, sessions and minutes per friend, with a badge for unread messages |
| Peer review | Four one-to-five star ratings (fluency, pronunciation, vocabulary, content) plus an optional one-line comment, given at the end of a session |
| Session summary | Shows the AI review and the partner's review of the learner side by side; the partner's block fills in automatically once submitted |
| Profile of a friend | Level, tags, practice volume, average peer ratings and the three most recent comments |
| Messages | Offline text messages; unread counts are shown, the list refreshes every five seconds and a toast announces new arrivals |
| Where ratings appear | Peer ratings live on the friends page and a friend's profile; the personal page shows only the AI review |

### 3.11 Social feed

| Item | Behaviour |
| --- | --- |
| Posts | Two kinds: a voice clip (recorded in the browser, 60 seconds maximum) or a text line ("quote") of up to 200 characters |
| Composer | Hold to record, release to stop, preview before publishing, optional one-line caption |
| Topics | Every post carries a topic; the feed can be filtered by topic chips built from topics already in use. Choosing *Other* reveals a free-text field, so a learner can post about anything |
| Comments | Each post has a comment thread: readers add a one-line reply, the list refreshes in place, and the count appears beside the like button |
| Scope | Every signed-in learner can read and like posts; a *friends only* switch narrows the feed to friends and the reader |
| Likes | One like per learner per post, toggled by clicking again |
| Deletion | Authors can delete their own posts; the server rejects deletion by anyone else |
| Storage | Voice clips are stored as data URLs in SQLite; the server rejects clips longer than 60 seconds and oversized payloads |

### 3.12 Growth profile and achievements

| Item | Behaviour |
| --- | --- |
| Topic radar | Eight interest topics; radius = minutes spent on each; social-preference tags are excluded from topic statistics |
| Fallback | Fewer than three topics are shown as a ranked list instead of a radar |
| Achievements | Eight rules evaluated server-side: first session, five-day streak, ten-minute session, stretch session completed, 300 accumulated minutes, three distinct partners, B2 level, and twenty transcript reviews |

---

## 4. Deployment modes

| Capability | Full service (local) | Static demo (GitHub Pages) |
| --- | --- | --- |
| Interface and navigation | ✓ | ✓ |
| Sign-in | ✓ database-backed | ✓ fixed demo accounts (`demo` / `123456`) |
| Registration | ✓ persisted | ✗ resets on page reload |
| Level assessment | ✓ persisted, microphone required | ✓ scored locally against sample data |
| Topic picking and preparation cards | ✓ | ✓ |
| Partner list and paging | ✓ | ✓ sample partners only |
| Invitations between real accounts | ✓ | ✗ |
| Rooms and voice calls | ✓ | ✗ requires the API service |
| AI practice and reviews | ✓ requires `DEEPSEEK_API_KEY` (local rule-based fallback without it) | ✗ requires the API service |
| Session records | ✓ persisted | ✗ |
| Dashboard, radar, achievements | ✓ computed from records | ✓ computed from sample records |

The demo build carries a persistent banner identifying itself as a static demonstration and is not a substitute for the full service.

---

## 5. Data model

| Table | Columns |
| --- | --- |
| `users` | `id`, `account`, `pass_hash`, `pass_salt`, `phone`, `email`, `level`, `tags`, `created_at` |
| `partners` | `id`, `name`, `level`, `tags`, `color` — sample partner pool |
| `practices` | `id`, `user_account`, `partner_name`, `minutes`, `created_at`, `mode`, `partner_tags` |

Transient state (rooms, invitations, presence, signalling messages) is held in memory and cleared when the service restarts.

## 6. API surface

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/register` | create an account |
| `POST` | `/api/login` | verify credentials, return profile |
| `GET` | `/api/partners` | paged partner matching for a track |
| `GET` / `POST` | `/api/practices` | list or record practice sessions |
| `GET` | `/api/profile` | dashboard, history, topics, achievements |
| `POST` | `/api/presence` | heartbeat with the current track |
| `POST` / `GET` | `/api/invite`, `/api/invites` | send and read invitations |
| `POST` | `/api/invite/respond` | accept or decline |
| `POST` | `/api/room/create`, `/api/room/join` | room lifecycle |
| `GET` | `/api/room/state` | room state and caller role |
| `POST` / `GET` | `/api/signal` | WebRTC signalling exchange |
| `POST` | `/api/room/leave` | leave; records the session for both participants |

---

## 7. Architecture notes

- **No UI framework.** Views are hand-written DOM with a small hash router; each screen owns one module.
- **No server framework.** A single `node:http` handler with explicit routes.
- **Single-file database.** `node:sqlite`; the database file is created on first start and seeded with sample data.
- **Audio is peer-to-peer.** The server only relays session descriptions and network candidates.
- **Server-side accounting.** Session records are produced by the server, not by either client, so both participants always receive one.
- **Stateless sessions.** Login returns an HMAC-SHA256 signed token; the browser sends it as `Authorization: Bearer …`. No session table is needed.
- **One port in production.** When `dist/` exists the API server also serves the built web app, so `npm start` is enough.
- **Rooms survive restarts.** Room metadata (host, guest, topic, track, client identifiers) is stored in SQLite; open rooms from the last two hours are reloaded on boot, and WebRTC re-signals through the existing retry path.

## 8. Known limitations

| Limitation | Consequence |
| --- | --- |
| Speech recognition runs in the browser | Chrome/Edge only, requires a network connection, and accuracy varies by microphone |
| Model features need a key | Without `DEEPSEEK_API_KEY`, assessment falls back to rule scores and reviews fall back to fixed templates |
| TURN must be supplied | Only STUN is configured by default; peers behind symmetric NAT will not connect until `TURN_URL` is set |
| No rate limiting or abuse protection | Not intended for open internet exposure without a reverse proxy in front |
| Static demo cannot register persistently | Demo accounts are reset on reload |
| Tokens are not revocable | Signing out clears the browser copy; a stolen token stays valid until it expires (seven days) |

## 9. Roadmap

1. Token revocation and refresh, plus rate limiting for public deployment.
2. A bundled TURN configuration and connection-quality indicator.
3. Speech synthesis in the learner's own voice for shadowing practice.
4. Moderation tools for the community feed.
