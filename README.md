# CareerOS

The operating system for your job hunt. Track applications across the entire pipeline — from wishlist to offer — with Kanban, analytics, an AI assistant, and a Chrome extension that captures jobs from LinkedIn, Indeed, Naukri, Wellfound, and Internshala in one click.

## Architecture

This is a 3-part monorepo:

```
/                  → React frontend (this app, runs in preview)
/server            → Express + MongoDB + JWT + Google OAuth + OpenAI backend
/extension         → Chrome MV3 extension
```

The frontend works **standalone with mock data** out of the box. To switch it to your real Express backend, set `VITE_API_URL` and rebuild.

## Frontend

- React 19 + TanStack Start (file-based routing) + Vite
- Redux Toolkit (auth, applications, resumes, reminders, ui slices)
- Tailwind CSS v4 with a Vercel-mono design system (`src/styles.css`)
- Framer Motion animations, Recharts analytics, @dnd-kit for the Kanban
- Routes: `/login`, `/dashboard`, `/applications`, `/kanban`, `/analytics`, `/resumes`, `/reminders`, `/ai`, `/settings`

### Env

```
VITE_API_URL=https://your-careeros-api.example.com   # optional, falls back to mock data
```

## Backend (`/server`)

Standard MVC Express app. Deploy anywhere Node runs (Render, Railway, Fly.io, EC2).

```bash
cd server
cp .env.example .env       # fill in MONGODB_URI, JWT_SECRET, GOOGLE_CLIENT_ID, OPENAI_API_KEY
npm install
npm run dev
```

### Endpoints

| Method | Path                              | Description                          |
|--------|-----------------------------------|--------------------------------------|
| POST   | `/api/auth/signup`                | Email/password signup                |
| POST   | `/api/auth/login`                 | Email/password login                 |
| POST   | `/api/auth/google`                | Google OAuth (idToken)               |
| POST   | `/api/auth/forgot-password`       | Password reset                       |
| GET    | `/api/auth/me`                    | Current user                         |
| GET    | `/api/applications`               | List user applications               |
| POST   | `/api/applications`               | Create application                   |
| PATCH  | `/api/applications/:id`           | Update                               |
| PATCH  | `/api/applications/:id/status`    | Change status (Kanban move)          |
| DELETE | `/api/applications/:id`           | Delete                               |
| GET    | `/api/resumes`                    | List resumes                         |
| POST   | `/api/resumes`                    | Upload (multipart)                   |
| DELETE | `/api/resumes/:id`                | Delete                               |
| GET    | `/api/reminders`                  | List                                 |
| POST   | `/api/reminders`                  | Create                               |
| PATCH  | `/api/reminders/:id`              | Update / mark done                   |
| DELETE | `/api/reminders/:id`              | Delete                               |
| POST   | `/api/ai/cold-email`              | Generate cold email                  |
| POST   | `/api/ai/referral`                | Generate referral message            |
| POST   | `/api/ai/summarize-jd`            | Summarize job description            |
| POST   | `/api/ai/ats-analysis`            | ATS resume scoring                   |
| POST   | `/api/ai/skill-gaps`              | Suggest missing skills               |
| POST   | `/api/ai/interview-prep`          | Interview question generator         |
| POST   | `/api/ai/followup`                | Follow-up email                      |
| GET    | `/api/analytics/overview`         | Conversion + response stats          |

Security: Helmet, CORS allowlist, express-rate-limit, express-validator, JWT-protected routes with role middleware.

## Chrome Extension (`/extension`)

See `extension/README.md`. MV3 manifest with content scripts that scrape job pages and POST to `/api/applications`.

## Deploy

| Layer        | Recommended host           |
|--------------|----------------------------|
| Frontend     | Vercel / Cloudflare Pages  |
| Backend      | Render / Railway / Fly.io  |
| MongoDB      | MongoDB Atlas              |
| Extension    | Chrome Web Store           |

## Demo login

The preview ships with a "demo@careeros.app / demo1234" credential and a Google sign-in shortcut — both load mock data so you can explore the full UI without spinning up the backend.
