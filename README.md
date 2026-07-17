# Lexora

Lexora is a personal-dictionary app: collect new words as you meet them, tag how hard they are, and track your vocabulary growing over time.

This is a v2 rebuild of an earlier project — same idea, redesigned UI, and a simplified backend.

> 📸 **Add 2–3 screenshots here** (welcome page, "My Words" view, progress page) once you've run the app locally. Recruiters look at the README before the code, so this is the highest-value thing to add.

---

## Live demo

`your-deployed-link-here.com` — *(deploy the `client` to Vercel/Netlify and the `server` to Render/Railway, then drop the link here. See [Deploying](#deploying) below.)*

Demo account: `demo@lexora.app` / `demo1234` (created by `npm run seed`, see below)

---

## Why this exists

The original version of Lexora used MongoDB + a hand-rolled auth flow + a single 1,300-line CSS file. This rebuild keeps the same features but:

- Swaps MongoDB for **SQLite via Prisma** — no cloud database account needed to run the project, just `npx prisma migrate dev`.
- Replaces manual `try/catch` scattered across routes with **centralized error handling** and **Zod request validation**.
- Replaces the custom CSS file with a small **design-token system** (Tailwind config) so the UI is consistent everywhere.
- Adds real client-side **routing** (`react-router-dom`) instead of manually swapping components with state.
- Splits state management into **React Context** (`AuthContext`, `WordsContext`) instead of prop-drilling through the whole tree.

## Features

- Email/password auth with hashed passwords (bcrypt) and JWTs
- Add, edit, delete, and search personal vocabulary entries
- Tag each word `easy` / `medium` / `hard`, and bookmark favorites
- **Review Mode** — a flashcard-style practice session that prioritizes words you haven't reviewed recently, and nudges each word's difficulty up or down based on whether you knew it
- A day-streak counter that tracks how many consecutive days you've added a word
- **Discover** page pulls 6 random words with real definitions from the free [dictionaryapi.dev](https://dictionaryapi.dev) API each time you visit
- Words grouped alphabetically like an actual dictionary when sorted A–Z, with a "favorites only" filter
- Progress page with total words, streak, review count, a difficulty breakdown, and a 7-day activity chart
- Editable profile (name, bio, avatar)
- Dark/light mode, adjustable font size, default sort order, and a difficulty-highlight toggle — all saved locally per device
- Export your collection to JSON and re-import it later (handy as a personal backup)

## Tech stack

![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?logo=tailwindcss&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-07405E?logo=sqlite&logoColor=white)

**Frontend:** React 18, Vite, React Router, Tailwind CSS, Axios
**Backend:** Node.js, Express, Prisma ORM, SQLite, JWT, bcrypt, Zod

## Architecture

```
┌─────────────────┐        HTTPS / JSON        ┌──────────────────┐        ┌──────────────┐
│  React (Vite)    │ ─────────────────────────▶ │  Express API     │ ─────▶ │  SQLite (via │
│  client/         │ ◀───────────────────────── │  server/         │ ◀───── │  Prisma)     │
└─────────────────┘        JWT in header        └──────────────────┘        └──────────────┘
```

- The client never touches the database directly — every read/write goes through the Express API.
- Auth is stateless: the server signs a JWT on login/register, the client stores it and sends it as a `Bearer` token on every request.
- Every request that touches a user's words is scoped to `req.userId` from that JWT, so one user can never read or edit another user's words.

## Project structure

```
Lexora/
├── server/
│   ├── prisma/
│   │   ├── schema.prisma       # User + Word models
│   │   └── seed.js             # Creates a demo account with sample words
│   └── src/
│       ├── controllers/        # Request handling + business logic
│       ├── routes/             # Express route definitions
│       ├── middleware/         # auth, validation, error handling
│       ├── schemas/            # Zod request validation schemas
│       ├── lib/prisma.js       # Shared Prisma client
│       └── server.js           # Entry point
└── client/
    └── src/
        ├── pages/              # One file per route (Welcome, Login, Words, ...)
        ├── components/         # Reusable UI (Sidebar, WordCard, modals)
        ├── context/            # AuthContext + WordsContext (global state)
        ├── api/                # Axios wrappers for the backend
        └── data/wordBank.js    # Curated word list for the Discover feature
```

## Getting started

**Requirements:** Node.js 18+

### 1. Backend

```bash
cd server
npm install
cp .env.example .env          # generate a JWT_SECRET, e.g. `openssl rand -hex 32`
npx prisma migrate dev --name init
npm run seed                  # optional: creates demo@lexora.app / demo1234
npm run dev
```

The API runs on `http://localhost:5000`.

> Already had this project set up before and just pulled an update? Run `npx prisma migrate dev` again — it'll pick up any new fields (like `favorite` and review tracking) without touching your existing data.

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env          # optional, defaults to localhost:5000
npm run dev
```

The app runs on `http://localhost:5173`.

## API reference

| Method | Route              | Auth required | Description                    |
|--------|--------------------|:--:|---------------------------------|
| POST   | `/api/auth/register` |    | Create an account               |
| POST   | `/api/auth/login`    |    | Log in, returns a JWT           |
| GET    | `/api/auth/me`       | ✅ | Get the current user's profile  |
| PATCH  | `/api/auth/me`       | ✅ | Update name / bio / avatar      |
| GET    | `/api/words`         | ✅ | List the current user's words   |
| POST   | `/api/words`         | ✅ | Create a word                   |
| PATCH  | `/api/words/:id`     | ✅ | Update a word                   |
| PATCH  | `/api/words/:id/review` | ✅ | Log a review result (`known`/`unknown`), adjusting difficulty |
| DELETE | `/api/words/:id`     | ✅ | Delete a word                   |

## Deploying

- **Client:** any static host that supports Vite builds (Vercel, Netlify). Set `VITE_API_URL` to your deployed API's URL.
- **Server:** any Node host (Render, Railway, Fly.io). SQLite works for a demo/portfolio deployment; for production-grade multi-instance hosting, swap the Prisma `datasource` provider to `postgresql` — the rest of the code doesn't change.

## Possible next steps

- Swap SQLite for Postgres for a production deployment
- True spaced-repetition scheduling (e.g. SM-2) instead of the simple difficulty-ladder used now
- Add tests (Vitest for the client, Supertest for the API)

## Putting this on your resume

A few adaptable bullet points, in case they're useful:

- *Built Lexora, a full-stack vocabulary tracker (React, Express, Prisma/SQLite) with JWT auth and a REST API supporting CRUD operations scoped per user.*
- *Designed a token-based UI system in Tailwind CSS and implemented client-side routing with React Router across 8 views, including light/dark theming.*
- *Built a flashcard-style review mode with a difficulty-ladder algorithm that adapts each word's difficulty based on recall performance.*
- *Integrated a third-party dictionary API to power a "word discovery" feature with live definitions.*

## License

MIT — feel free to use this as a base for your own project.
