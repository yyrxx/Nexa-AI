# Unknown — تحدث مع مجهول

An anonymous, real-time chat platform. No account, no e-mail, no profile: a visitor
picks a language, presses **Start Chatting**, and is paired on the server with another
available stranger. Conversations are live, disposable, and never written to a database.

The interface is fully bilingual (English LTR by default, Arabic RTL) and built as a
premium dark, glassmorphic SaaS-style product with a mobile-first layout.

---

## 1. What is implemented

**Language system**

- A dedicated language gate on the first visit (homepage ships it in markup, every other
  page injects the same gate), with 🇬🇧 English and 🇮🇶 العربية cards. No language is forced.
- `localStorage["unknown.lang"]` remembers the choice; a switcher is available in the
  header of every page and in Settings.
- Arabic switches the whole document to `dir="rtl"` and `lang="ar"`; layout, spacing and
  icons mirror through CSS logical properties. Every string (buttons, menus, toasts,
  errors, empty states, 404, privacy policy) is translated — 330+ keys per language.
- Numbers and times are formatted per locale (`Intl.NumberFormat`, 12/24-hour aware).

**Pages**

| Route | Purpose |
| --- | --- |
| `/` | Language gate + marketing homepage: hero, live stats, chat preview, features, how it works, safety, CTA, footer |
| `/chat` | Matchmaking and the chat interface |
| `/settings` | Language, appearance (3 themes), notifications, privacy summary, reset |
| `/privacy` | Privacy policy and safety guidance |
| `/privacy-policy` | 301 redirect to `/privacy` |
| any other path | Custom bilingual 404 page (JSON for `/api/*` and Socket.IO paths) |

**Chat interface**

- Stranger alias (`Stranger #4821`) generated server-side, connection status
  (`Searching…`, `Connected`, `Reconnecting…`, `Ended`), message timestamps, typing
  indicator, Enter-to-send, character counter.
- Actions: skip (confirm modal), end conversation (confirm modal), report user with an
  optional block, cancel search, find someone new, back to home.
- States: empty, searching (animated), active, partner reconnecting, ended (with a
  reason-specific message), connection lost.
- Toasts for every outcome, sound + optional browser notifications, scroll-reveal
  animations, reduced-motion support.

**Matchmaking (real, server-side)**

- FIFO queue of waiting sessions; pairing happens in `ChatState._try_match_unlocked`.
- A user can never be matched with themselves, with someone already chatting, or with
  someone they blocked / who blocked them.
- Disconnected waiting users leave the queue immediately. A user who drops mid-chat gets
  a grace period (`RECONNECT_GRACE_SECONDS`, default 25 s); if they do not return, the
  partner is notified and the room is closed.
- Skip closes the current room, tells the partner, and immediately re-queues the skipper.
- Many conversations run concurrently; all state is per-token and per-room.

**Real-time messaging**

- Socket.IO (Flask-SocketIO, `async_mode="threading"`). Messages are emitted only to the
  two sockets in the room — never broadcast.
- Server-side validation: Unicode NFC normalisation, control characters and bidi
  override/isolate characters stripped, whitespace collapsed, per-line trimming, maximum
  length (1000 chars default), empty messages rejected.
- Rate limiting: 10 messages / 5 s, 30 typing events / 5 s, 3 reports / 10 min, plus
  Flask-Limiter on HTTP endpoints.
- Idempotency: each message carries a `clientId`; duplicates within the last 20 messages
  are ignored, so a reconnecting client cannot double-send.
- Reconnection: the anonymous token lives in `sessionStorage`. On reconnect the client
  re-authenticates, rejoins its room, and receives the room history (capped at
  `ROOM_HISTORY_LIMIT`, default 100 messages). The partner sees `online` again.

**Privacy and moderation**

- No registration, no e-mail, no public profile. The anonymous token is a random value
  stored in the browser; only its SHA-256 hash (peppered with `ANON_HASH_PEPPER`) is ever
  persisted, and only when a report or block is filed.
- Message bodies are never stored. Rooms live in memory and are removed when a
  conversation ends.
- Reports and blocks are stored in SQLite (`reports`, `blocks`). A block is permanent for
  the pair and prevents future matching in both directions.
- Reporting without blocking records the report and keeps the conversation open; reporting
  with blocking ends it for both people.
- The privacy page states plainly that hosting infrastructure may process technical data
  such as IP addresses to run and protect the service — the product never claims perfect
  anonymity.
- Security headers on every response: strict CSP (no inline or third-party scripts),
  `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`,
  `Permissions-Policy`, COOP/CORP, HSTS when served over HTTPS. All user content is
  rendered with `textContent`, never `innerHTML`.

**Extras**

- Live counters (online, waiting, active conversations) computed from real state and
  pushed every 5 s over `stats:update`, also available at `GET /api/stats`.
- PWA: manifest, maskable icons, and a service worker that caches the static shell and
  never caches API or socket traffic.
- SEO: descriptive title/description, Open Graph and Twitter tags, canonical link,
  `robots.txt`-friendly structure, semantic landmarks, accessible labels and focus states.
- Self-hosted fonts (Manrope for Latin, IBM Plex Sans Arabic for Arabic) — no third-party
  requests at runtime.

---

## 2. Architecture

```
Browser (HTML + CSS + vanilla JS + Socket.IO client)
        │  HTTP  ──►  Flask routes  ──►  templates / JSON API
        │  WS    ──►  Flask-SocketIO handlers  ──►  ChatState (in-memory, RLock)
        │                                          │
        │                                          └─► SQLAlchemy ─► SQLite (reports, blocks)
```

**Backend** — Flask application factory (`backend/app/__init__.py`) that registers the
routes blueprint, initialises extensions, imports the models (so `db.create_all()` sees
them), applies security headers and error handlers, and serves the static frontend.

`backend/app/state.py` is the heart of the service. It owns:

- `UserSession` — token, socket id, alias number, language, state
  (`idle` / `waiting` / `chatting`), room, partner, connection id, rate-limit deques,
  disconnect and cleanup timers.
- `Room` — id, two participant tokens, creation time, and a bounded message list.
- `ChatState` — a `threading.RLock`-guarded registry of sessions, the waiting queue, and
  the room table. Every mutation (queue join/leave, matching, messaging, skipping, ending,
  reporting, disconnecting) happens inside the lock, and socket emits are issued after the
  state is consistent.

Because the state is in memory, the app is designed to run as **one process**. That is the
correct trade-off for a disposable-chat service: it keeps matching instantaneous and
message storage ephemeral. To scale horizontally you would move the queue and rooms to
Redis (pub/sub + a shared store) and enable sticky sessions — the state layer is isolated
in one module precisely so that swap is contained.

**Frontend** — no build step, no framework. Each page is a static HTML document that loads
`css/base.css` (tokens, reset, typography, motion), `css/components.css` (header, buttons,
cards, modals, toasts, gate, chat shell) and `css/pages.css` (page-specific layout), plus
`js/i18n.js`, `js/app.js` and a page script. `js/app.js` is the shared UI layer: language
gate, language switchers, mobile nav, reveal animations, toasts, modals, live stats and
service-worker registration.

---

## 3. Project structure

```
backend/
  run.py                  development entry point (socketio.run)
  wsgi.py                 production entry point (gunicorn target)
  requirements.txt
  app/
    __init__.py           app factory, security headers, error handlers, static routes
    config.py             env-driven settings
    extensions.py         db, limiter, socketio instances
    models.py             Report and Block tables
    routes.py             pages, /api/health, /api/stats, /api/config, /sw.js, 404
    sockets.py            Socket.IO event handlers and ack contracts
    state.py              matchmaking, rooms, messaging, reconnection, moderation
    validation.py         message/report sanitisation and length rules
frontend/
  index.html              language gate + homepage
  chat.html               chat interface
  settings.html           settings
  privacy.html            privacy policy and safety
  404.html                custom not-found page
  manifest.json, sw.js    PWA
  css/                    base.css, components.css, pages.css
  js/                     i18n.js, app.js, boot.js, chat.js, settings.js
  vendor/socket.io.min.js Socket.IO client 4.8.1 (self-hosted)
  assets/                 fonts (woff2), logo, icons
tests/
  test_app.py             52 backend tests (pytest)
  e2e_browser.py          46 browser checks (Playwright, two/three real clients)
  conftest.py
outputs/                  screenshots used for visual review
instance/unknown.db       SQLite database (created on first run, safe to delete)
```

---

## 4. Running locally

Requirements: Python 3.11+.

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
PORT=5055 python3 run.py
```

Open <http://127.0.0.1:5055>. To test matchmaking, open the site in two different
browsers (or a normal and a private window) — each gets its own anonymous token.

The SQLite database and its tables are created automatically on first start at
`instance/unknown.db`.

### Production

```bash
cd backend
gunicorn --worker-class gthread --threads 32 --workers 1 --bind 0.0.0.0:8000 wsgi:app
```

`--workers 1` is required: the matchmaking state is in-process. `gthread` with a generous
thread count handles the long-lived Socket.IO connections. Put a TLS-terminating reverse
proxy in front, set `TRUST_PROXY=1` so `ProxyFix` honours `X-Forwarded-*`, and serve over
HTTPS so the HSTS header and service worker are active.

---

## 5. Configuration

All settings have safe defaults and can be overridden with environment variables.

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` / `HOST` | `5000` / `127.0.0.1` | Development server binding |
| `SECRET_KEY` | random per process | Flask session signing key |
| `DATABASE_URL` | `sqlite:///instance/unknown.db` | Any SQLAlchemy URL; PostgreSQL works unchanged |
| `ANON_HASH_PEPPER` | random per process | Pepper for hashing anonymous tokens before storage — set a fixed value in production so blocks survive restarts |
| `TRUST_PROXY` | `0` | Set to `1` behind a reverse proxy |
| `MAX_MESSAGE_LENGTH` | `1000` | Maximum characters per message |
| `MAX_REPORT_DETAILS` | `500` | Maximum characters of report details |
| `ROOM_HISTORY_LIMIT` | `100` | Messages kept per room for reconnection replay |
| `MESSAGE_RATE_LIMIT` / `MESSAGE_RATE_WINDOW` | `10` / `5` | Messages per window (seconds) |
| `TYPING_RATE_LIMIT` / `TYPING_RATE_WINDOW` | `30` / `5` | Typing events per window |
| `REPORT_RATE_LIMIT` / `REPORT_RATE_WINDOW` | `3` / `600` | Reports per window |
| `RECONNECT_GRACE_SECONDS` | `25` | How long a disconnected chatter keeps their room |
| `STATS_LOOP` | `5` | Seconds between live stat broadcasts |
| `SOCKETIO_PING_INTERVAL` / `SOCKETIO_PING_TIMEOUT` | `10` / `20` | Heartbeat tuning |
| `MAX_HTTP_BUFFER_SIZE` | `262144` | Maximum Socket.IO payload |
| `SOCKETIO_CORS_ALLOWED_ORIGINS` | same-origin | Comma-separated origins if the client is hosted elsewhere |

---

## 6. Socket.IO contract

Client → server (all handlers reply with an ack object `{ok: true, ...}` or
`{ok: false, error: "<code>"}`):

| Event | Payload | Notes |
| --- | --- | --- |
| *(connect)* | `auth: {token?, lang}` | The handshake registers or resumes a session; the server replies with `session:ready` |
| `queue:join` | — | Joins the waiting queue |
| `queue:leave` | — | Leaves the queue |
| `chat:message` | `{text, clientId}` | Validated, rate-limited, de-duplicated |
| `chat:typing` | `{isTyping}` | Throttled |
| `chat:skip` | — | Closes the room, re-queues the sender |
| `chat:end` | — | Closes the room, returns to idle |
| `chat:report` | `{reason, details?, block?}` | Persists the report, optionally blocks |
| `stats:request` | — | Replies with the current counters |

Server → client: `session:ready`, `session:replaced`, `match:searching`,
`match:found`, `queue:left`, `chat:message`, `chat:typing`, `chat:ended`
(`reason`: `skipped` / `left` / `disconnected` / `you_left` / `blocked`),
`partner:connection` (`online` / `reconnecting`), `stats:update`.

Error codes: `not_connected`, `already_chatting`, `not_in_chat`, `no_partner`,
`invalid_reason`, `rate_limited` (with `retry_after`), `message_too_long` (with `max`),
`empty_message`, `invalid_input`, `server_error`.

---

## 7. Tests

```bash
# Backend: 52 tests — validation, matchmaking, messaging, skip/end, reporting,
# blocking, reconnection, rate limits, headers, routes, 404, stats.
python3 -m pytest tests/test_app.py -q

# Browser: 46 checks — Playwright drives two or three real clients through the
# language gate, matchmaking, messaging, typing, skip, report + block, end flow,
# settings, Arabic RTL, 404, mobile overflow, reconnection and history replay.
# Requires the server to be running on http://127.0.0.1:5055.
python3 tests/e2e_browser.py
```

The browser suite asserts there are no console errors or uncaught exceptions in any
client. Screenshots of every page in both languages and at desktop/mobile widths are
written to `outputs/` on each run.

---

## 8. Design notes

- Palette: obsidian/deep-navy backgrounds, violet (`#8b5cf6`) and electric-blue
  (`#6366f1`) accents, cyan highlights. Three selectable themes (Obsidian, Midnight,
  Violet) share one set of CSS custom properties.
- Glass surfaces use layered translucent gradients, 1px light borders and soft shadows
  rather than heavy blur, keeping the interface smooth on low-end Android devices.
- Motion is limited to transform/opacity, respects `prefers-reduced-motion`, and never
  blocks input.
- RTL is handled with logical properties (`inset-inline-*`, `margin-inline-*`,
  `padding-block`) and a `--dir` variable, so there is no duplicated RTL stylesheet.
- Typography: Manrope (variable) for Latin, IBM Plex Sans Arabic for Arabic, both
  self-hosted as woff2 with `font-display: swap`.
