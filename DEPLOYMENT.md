# BuildStack V1 (`v1.0.0`) — Production Deployment Guide

This document describes the live production configuration and deployment workflow for BuildStack V1 using **Vercel** (Next.js frontend), **Render** (Express.js backend), **MongoDB Atlas** (database), and **Firebase** (authentication).

---

## 1. Live Production Environment

- **Release Version:** `v1.0.0`
- **Frontend (Vercel):** [https://buildstack-alpha.vercel.app](https://buildstack-alpha.vercel.app)
- **Backend (Render):** [https://buildstack-backend-699j.onrender.com](https://buildstack-backend-699j.onrender.com)
- **Health Endpoint:** [https://buildstack-backend-699j.onrender.com/api/health](https://buildstack-backend-699j.onrender.com/api/health)
- **Database:** MongoDB Atlas (`buildstack` database)
- **Authentication:** Firebase Authentication (Email/Password, Google, GitHub) + Firebase Admin SDK
- **Node.js Runtime:** `>=22.0.0 <25.0.0` (Node 22 LTS recommended on both Vercel and Render)

---

## 2. Deployment Order

1. **Provision MongoDB Atlas** using a dedicated production database/cluster isolated from local development.
2. **Deploy Backend on Render** (`server/` root directory) and confirm `GET /api/health` returns HTTP `200` (`status: "ok"`, `database: "connected"`).
3. **Verify Assessment Seeding** (`27` quizzes / `135` MCQs and `81` practice questions seed idempotently on first request or via CLI).
4. **Deploy Frontend on Vercel** (`.` root directory) with `NEXT_PUBLIC_API_URL=https://buildstack-backend-699j.onrender.com`.
5. **Verify CORS & Firebase Authorized Domains** include `https://buildstack-alpha.vercel.app` / `buildstack-alpha.vercel.app`.
6. **Run Post-Deploy Verification** across health check, Email/Password + Google/GitHub login, `/home`, `/dashboard`, `/notes`, `/learn`, quizzes, and practice.

---

## 3. MongoDB Atlas Configuration

- **Environment Isolation:** Keep production and development databases separate so QA and local test accounts never mix with production user records.
- **Least-Privilege Access:** Configure a database user with `readWrite` permissions scoped specifically to the `buildstack` database.
- **Restricted Network Access:**
  - Retrieve Render's outbound IP addresses from the Render Dashboard (**Connect → Outbound**).
  - Restrict **MongoDB Atlas → Network Access → IP Access List** to those Render outbound IP ranges (plus your administrative IP only when running maintenance/CLI seeds).
  - Avoid leaving `0.0.0.0/0` open unless strictly required by dynamic hosting constraints.

---

## 4. Backend Deployment (Render)

### Service Settings
- **Root Directory:** `server`
- **Environment:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`

### Required Environment Variables
| Variable | Purpose |
| :--- | :--- |
| `NODE_ENV` | Set to `production` |
| `CLIENT_URL` | Exact comma-separated frontend origin(s), set to `https://buildstack-alpha.vercel.app` (no trailing slash, paths, or `*` wildcards) |
| `MONGODB_URI` | Production MongoDB Atlas connection string |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_CLIENT_EMAIL` | Firebase Admin service account email |
| `FIREBASE_PRIVATE_KEY` | Firebase Admin service account private key (preserving `\n` newlines) |
| `API_RATE_LIMIT_MAX` | Optional (default `300` requests per 15-minute window per IP; `/api/health` is excluded) |

> **Notes:**
> - Render injects `PORT` automatically.
> - `app.set("trust proxy", 1)` is configured for Render's single reverse-proxy hop so `express-rate-limit` resolves client IPs accurately without trusting spoofed `X-Forwarded-For` prefixes.
> - `GET /api/health` returns HTTP `200` when MongoDB is connected and HTTP `503` when disconnected, without exposing connection strings or stack traces.

### Render Free-Tier Cold-Start Limitations
- Render free-tier web services spin down after ~15 minutes of inactivity.
- The first request after idle may take **30–50 seconds** to wake the service.
- The frontend API client (`src/lib/api.js`) uses a **45-second timeout** (`DEFAULT_REQUEST_TIMEOUT_MS`) and surfaces a clear timeout message if a cold start exceeds 45 seconds.

---

## 5. Frontend Deployment (Vercel)

### Project Settings
- **Root Directory:** `.`
- **Framework Preset:** `Next.js`
- **Install Command:** `npm install`
- **Build Command:** `npm run build`

### Required Environment Variables
| Variable | Purpose |
| :--- | :--- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Web API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase Web App ID |
| `NEXT_PUBLIC_API_URL` | `https://buildstack-backend-699j.onrender.com` (**required** in production; there is no localhost fallback when `NODE_ENV === "production"`) |

---

## 6. Firebase Console Configuration

1. Open **Firebase Console → Authentication → Settings → Authorized domains**.
2. Ensure `buildstack-alpha.vercel.app` (and any custom production domain) is listed.
3. Verify **Email/Password**, **Google**, and **GitHub** providers are enabled with valid OAuth callback URLs.

---

## 7. Assessment Seeding, Rollback & Limitations

### Idempotent Assessment Seeding
Quizzes (`27` quizzes, `135` MCQs) and practice questions (`81` challenges) seed idempotently on first backend request and can also be run manually via CLI:

```bash
cd server
node src/seeds/seedAssessments.js
```

- Uses `bulkWrite` `$set` + `upsert: true` keyed by `quizId` and `questionId`.
- Preserves existing `User`, `QuizAttempt`, `PracticeAttempt`, `Note`, and `Notification` collections.
- Explicitly targets `{ dbName: "buildstack" }`.

### Rollback Procedure
- **Vercel:** Promote a previous verified deployment under **Deployments → Promote to Production**.
- **Render:** Use **Rollback to this deploy** (or redeploy a previous verified commit).
- **Database:** Create a MongoDB Atlas backup/snapshot before major schema or seed changes.

### Known Limitations
- **Cold-Start Latency:** Free-tier Render instances incur a 30–50s wake-up delay after idle.
- **No Containerized Code Runner:** Practice questions are evaluated via server-side answer matching rather than arbitrary code execution.
- **Static Catalog Scope:** Curated catalog data (domains, skills, roadmaps, resources, study notes) is bundled with the app; user profiles, progress, notes, bookmarks, notifications, and assessment attempts persist in MongoDB Atlas.
