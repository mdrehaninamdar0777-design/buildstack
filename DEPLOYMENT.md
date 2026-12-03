# BuildStack V1 — Production Deployment Guide

This guide covers deploying BuildStack V1 using **Vercel** (Next.js frontend), **Render** (Express.js backend), **MongoDB Atlas** (database), and **Firebase** (authentication).

---

## 1. Architecture & Runtime

- **Frontend:** Next.js App Router on **Vercel**
- **Backend:** Express.js API on **Render** (free-tier Web Service)
- **Database:** **MongoDB Atlas** (`buildstack` database)
- **Auth:** **Firebase Authentication** + Firebase Admin SDK
- **Node.js Runtime:** `>=22.0.0 <25.0.0` (Node 22 LTS recommended on both Vercel and Render)

---

## 2. Recommended Deployment Order

1. **Provision MongoDB Atlas** (separate production cluster/database from development).
2. **Deploy Backend on Render** and verify `/api/health` returns HTTP `200` (`database: "connected"`).
3. **Seed Assessments** (optional CLI run against production DB, or automatic idempotent upsert on first assessment request).
4. **Deploy Frontend on Vercel** pointing `NEXT_PUBLIC_API_URL` to the live Render HTTPS URL.
5. **Update CORS & Firebase Authorized Domains** with the live Vercel URL.
6. **Run Post-Deploy Smoke Tests** across auth, roadmaps, notes, quizzes, practice, and health checks.

---

## 3. MongoDB Atlas Configuration

- **Environment Isolation:** Always use a **separate** MongoDB Atlas database/cluster for production vs local development so test accounts and QA runs never affect production users.
- **Least-Privilege User:** Create a dedicated database user with `readWrite` permission scoped only to the `buildstack` database.
- **Restricted Network Access (Preferred):**
  - On Render, find your service's **Outbound IP addresses** in the Render Dashboard (**Connect → Outbound**).
  - Add those specific Render outbound IP ranges (and your own administrative IP if running CLI seeds) to **MongoDB Atlas → Network Access → IP Access List**.
  - Avoid leaving `0.0.0.0/0` open permanently unless your hosting tier cannot use static outbound IPs.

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
| `CLIENT_URL` | Exact comma-separated frontend origin(s), e.g. `https://your-app.vercel.app` (no trailing slash or `*` wildcards) |
| `MONGODB_URI` | Production MongoDB Atlas connection string |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_CLIENT_EMAIL` | Firebase service account email |
| `FIREBASE_PRIVATE_KEY` | Service account private key (with `\n` newlines preserved) |
| `API_RATE_LIMIT_MAX` | Optional (default `300` requests per 15 min per IP; `/api/health` is excluded) |

> **Note:** Render injects `PORT` automatically. Do not hardcode `PORT=5000` unless required.

### Render Free-Tier Cold Starts
- Render free-tier web services spin down after ~15 minutes of inactivity.
- The first request after idle may take **30–50 seconds** to wake the service.
- The frontend API client (`src/lib/api.js`) uses a **45-second request timeout** (`DEFAULT_REQUEST_TIMEOUT_MS`) and surfaces a clear retry message if a cold start exceeds the timeout.

---

## 5. Frontend Deployment (Vercel)

### Project Settings
- **Root Directory:** `.`
- **Framework Preset:** `Next.js`
- **Build Command:** `npm run build`
- **Install Command:** `npm install`

### Required Environment Variables
| Variable | Purpose |
| :--- | :--- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Web API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase Web App ID |
| `NEXT_PUBLIC_API_URL` | Live Render HTTPS URL (e.g. `https://buildstack-api.onrender.com`). **Required** in production — there is no localhost fallback in production builds. |

---

## 6. Firebase Console Configuration

1. Open **Firebase Console → Authentication → Settings → Authorized domains**.
2. Add your production Vercel domain (e.g., `your-app.vercel.app`) and any custom domain.
3. Verify **Email/Password**, **Google**, and **GitHub** providers (if enabled) have valid production callback URLs.

---

## 7. Assessment Seeding & Rollback

### Idempotent Assessment Seeding
Quizzes (`27` quizzes, `135` MCQs) and practice questions (`81` challenges) seed idempotently on first server request and can also be run manually via CLI:

```bash
cd server
node src/seeds/seedAssessments.js
```

- Uses `bulkWrite` `$set` + `upsert: true` keyed by `quizId` and `questionId`.
- Preserves existing `User`, `QuizAttempt`, `PracticeAttempt`, `Note`, and `Notification` collections.
- Explicitly connects to the `buildstack` database (`{ dbName: "buildstack" }`).

### Rollback Procedure
- **Vercel:** Open **Deployments** in Vercel and click **Promote to Production** on the previous verified deployment.
- **Render:** Open **Deploys** in Render and click **Rollback to this deploy** (or redeploy the previous Git commit).
- **Database:** Take a MongoDB Atlas snapshot/backup before major schema or seed changes; restore from Atlas snapshot if needed.
