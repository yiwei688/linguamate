# LinguaMate

**Find a language partner who actually wants to talk about the same things — then practise speaking with a real voice call and an AI co-pilot at your side.**

- **Live interface preview:** <https://yiwei688.github.io/linguamate/> — a static demonstration build (sample data, no backend; voice and rooms require the full service).
- **Feature specification:** [FEATURES.md](./FEATURES.md) — full behaviour, deployment modes, data model and known limitations.
- **Full service:** run two commands locally, see *Getting started*.

Most speaking-practice tools give you a random stranger and an empty chat box. LinguaMate starts from what you already like: it reads your interest and social tags, proposes one topic a day, and matches you two ways — a *Comfort* track built on shared tags, and a *Stretch* track that deliberately pairs you with someone from a different topic space. When a human partner is not available in time, the AI takes over so the session never ends in an empty screen.

> Interface copy is currently in Chinese; the codebase and this README are in English.

## Features

**Available now**

- **Accounts** — sign up / sign in, passwords stored as `scrypt` hashes with a per-user salt (never plaintext).
- **Initial level assessment** — read a short passage aloud and answer two spoken questions; reading accuracy, pausing, speech rate and completion produce a level, and a large-language-model pass adds grammar, vocabulary and coherence scores plus a one-line comment.
- **AI practice** — when no human partner shows up, talk with an AI partner whose persona follows the learner's social tag: hold the microphone, type, or turn on hands-free conversation where each turn ends after a short silence. Typed input is always available as a fallback.
- **AI review** — a session ends with a card that separates one concrete strength from one concrete improvement, generated from the actual transcript.
- **Topic preparation** — before matching, pick the topic for this session and review a preparation card (background, key words, sentence patterns, a model answer, pronunciation notes, questions and follow-ups). Same-topic partners are listed first.
- **Two-track matching** — Comfort matches partners who share at least one tag; Stretch matches partners with no tag overlap or a higher level. Filtering runs on the server, not in the browser.
- **Live partner list** — real accounts appear in the list for the mode they picked, pinned first with an online badge; invite one and they get a blocking accept/decline dialog.
- **Rooms** — create a room with a mode and a topic, share the 6-character code, or join one; the timer only starts when both people are in.
- **Two-person voice room** — WebRTC peer-to-peer audio with separate *microphone* and *headset* toggles, voice bubbles with browser speech-to-text, an 8-second idle rescue with talking points, level-based timing targets, topic switching, and browser TTS.
- **Friends, peer review and messages** — add friends by search or at the end of a session; leave four-star structured feedback plus a one-line comment; exchange offline messages with unread badges.
- **Community feed** — share a voice clip (up to 60 seconds) or a written line, filter by topic or by friends only, comment on posts, and like or delete your own.
- **Personal dashboard** — level, tags, total minutes, session count, the last 20 sessions grouped by year, a topic radar and achievement badges.
- **Practice records** — written server-side for both participants when a session ends; anything under one minute is not recorded, and the transcript can be saved on exit.

**In progress**

- AI fallback partner, AI persona and model-based scoring.
- Friend list, community feed and structured peer feedback.

## Tech stack

| Layer | Choice |
| --- | --- |
| Frontend | Vite + TypeScript, hand-written DOM — no UI framework |
| Backend | `node:http` — no Express, no Fastify |
| Database | `node:sqlite` — one file, no server, no port |
| Crypto | `node:crypto` (`scrypt` + random salt) |

The only dependencies are Vite and TypeScript. Everything else is Node standard library or browser API.

## Getting started

Requires **Node.js 22.5+** (developed on Node 24; TypeScript files are run directly by Node, no build step for the server).

```bash
npm install
cp .env.example .env.local     # optional: add your DeepSeek key, AUTH_SECRET, TURN settings

# terminal 1 — API + database (creates data/app.db on first run)
node --env-file-if-exists=.env.local server/index.ts

# terminal 2 — web app
npm run dev
```

Open http://localhost:5173 and sign in with the demo account:

```
account:  demo
password: 123456
```

The database is seeded on first start with 30 sample partners and 20 practice records for the demo account. Delete `data/app.db` to start over.

## Production

The API server also serves the built web app, so one port is enough:

```bash
npm run build          # writes dist/ (base "/")
npm start              # API + static files on http://localhost:8787
```

Before exposing it:

1. Set `AUTH_SECRET` in `.env.local` to a long random string — session tokens are signed with it.
2. Set `DEEPSEEK_API_KEY` if you want the AI features (they degrade gracefully without it).
3. Add a TURN server via `TURN_URL` / `TURN_USERNAME` / `TURN_CREDENTIAL` if peers behind symmetric NAT cannot connect; without it only STUN is offered.
4. Terminate TLS in front of the server (nginx, Caddy, Cloudflare) — the microphone and WebRTC require HTTPS.

### Security model

- Sessions are stateless HMAC-SHA256 tokens (`Authorization: Bearer …`), valid for seven days.
- Every `/api` route except `health`, `register` and `login` requires a valid token.
- Write endpoints ignore any account field in the request body and use the token's account instead, so a client cannot act as another learner.
- Passwords are stored as `scrypt` hashes with a per-account salt.

## Project layout

```
src/            browser app
  main.ts       login / register views + hash routing
  lobby.ts      matching hall
  api.ts        the single place that talks to the server
  auth.ts       session handling
server/
  index.ts      HTTP API (register, login, partners, practices)
  db.ts         schema, seeding, password hashing
data/app.db     SQLite file (git-ignored)
```

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/register` | create an account |
| `POST` | `/api/login` | verify credentials, return profile |
| `GET` | `/api/partners?mode=&tags=&level=&offset=` | paged partner matching |
| `GET` | `/api/practices?account=` | recent sessions |
| `POST` | `/api/practices` | record a finished session |

## Data model

- `users` — account, password hash + salt, phone, email, level, tags
- `partners` — name, level, tags, avatar colour
- `practices` — owning account, partner name, minutes, timestamp

## Status

Runs end to end: register → sign in → pick a track → get matched → leave with a record in the database. Voice practice, dashboard and growth charts are the next milestones.
