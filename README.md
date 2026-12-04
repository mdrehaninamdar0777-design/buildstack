# BuildStack (`v1.0.0`)

**Learn Development the Right Way.**
BuildStack is a full-stack developer learning platform that brings together structured career roadmaps, curated video tutorials and documentation, original study notes, server-scored quizzes, practice challenges, personal study notes, bookmarks, and progress tracking.

- **Live Website:** [https://buildstack-alpha.vercel.app](https://buildstack-alpha.vercel.app)
- **Backend Health Check:** [https://buildstack-backend-699j.onrender.com/api/health](https://buildstack-backend-699j.onrender.com/api/health)
- **Deployment Guide:** [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## Learning Catalog (`v1.0.0`)

- **4** Published Domains (*Web Development*, *Software Development*, *Artificial Intelligence*, *Data Science*)
- **27** Unique Published Skills
- **6** Career Roadmaps (*Frontend Developer*, *Backend Developer*, *Full Stack Developer*, *Software Developer*, *AI / ML Engineer*, *Data Scientist*)
- **31** Learning Stages & **90** Guided Lessons
- **108** Curated Learning Resources (**54** video tutorials & **54** official documentation / written guides)
- **81** Structured Study Topics (`3` per skill with concepts, syntax/formulas, examples, and common mistakes)
- **27** Skill Quizzes containing **135** MCQs (`5` per skill: `2 Easy`, `2 Medium`, `1 Hard`)
- **81** Practice Questions (`3` per skill: `1 Easy`, `1 Medium`, `1 Hard`)

---

## Features

- **Authentication & Account Security:** Firebase Authentication (Email/Password, Google, and GitHub) with protected routes, server-side Firebase Admin ID token verification, profile editing, password management, and recent-reauthentication-enforced account deletion.
- **Structured Roadmaps & Progress Sync:** Prerequisite-ordered stages and lessons with enrollment, lesson completion toggles, dynamic progress percentages, dashboard analytics, achievements, and in-app notifications.
- **Skill Detail Hub:** Unified tabs for Study Notes, Video Lectures, Documentation, Quiz, and Practice, plus Previous/Next skill navigation and bookmarking.
- **Server-Side Assessments:** Answer-protected quizzes and practice challenges (`correctIndex` and `acceptedAnswers` are never exposed on `GET` requests) with server-side evaluation and attempt history.
- **Personal Notes & Bookmarks:** Authenticated, user-isolated CRUD for personal markdown/text study notes (kept separate from the 81 curated study topics) and saved bookmarks.
- **Unified Search & Theme Support:** Global catalog search across domains, skills, and roadmaps, Grid/List views, filtering, sorting, responsive layouts, and persistent Light/Dark Mode.

---

## Technology Stack & Architecture

| Layer | Technology | Hosting |
| :--- | :--- | :--- |
| **Frontend** | Next.js 16.5 (App Router), React 19, Tailwind CSS v4, Lucide Icons, Recharts | Vercel |
| **Backend** | Node.js (`>=22.0.0 <25.0.0`), Express.js, Helmet, `express-rate-limit`, CORS | Render |
| **Database** | MongoDB Atlas + Mongoose (`buildstack` database) | MongoDB Atlas |
| **Authentication** | Firebase Auth (Client SDK) + Firebase Admin SDK | Firebase |

---

## Local Installation

### Prerequisites
- Node.js `>=22.0.0 <25.0.0` (Node 22 LTS recommended)
- A MongoDB Atlas cluster (or local MongoDB instance)
- A Firebase project with Authentication enabled (Email/Password, Google, GitHub)

### 1. Clone & Install Dependencies

```bash
git clone <your-repo-url>
cd buildstack

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Configure Environment Variables

Copy the example files and fill in your own credentials (never commit `.env.local` or `server/.env`):

```bash
cp .env.local.example .env.local
cp server/.env.example server/.env
```

**Frontend (`.env.local`):**
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_API_URL` (use `http://localhost:5000` locally)

**Backend (`server/.env`):**
- `NODE_ENV` (`development` locally, `production` on Render)
- `PORT` (`5000` locally)
- `CLIENT_URL` (`http://localhost:3000` locally)
- `API_RATE_LIMIT_MAX` (optional; defaults to `300` requests per 15 minutes per IP)
- `MONGODB_URI`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`

### 3. Run Locally

Start the Express backend and Next.js frontend in separate terminals:

```bash
# Terminal 1 — Backend API (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — Frontend App (http://localhost:3000)
npm run dev
```

### 4. Verification Commands

```bash
npm run check:content   # Validate catalog, curricula, resources, study notes, quizzes & practice integrity
npm run lint            # Run ESLint
npm run build           # Build production Next.js bundle
```

---

## Known Limitations

- **Render Free-Tier Cold Starts:** The backend service on Render's free tier spins down after ~15 minutes of inactivity; the first request after idle may take 30–50 seconds while the server wakes up. The frontend client uses a 45-second request timeout and surfaces a retry message if exceeded.
- **No Arbitrary Code Execution Sandbox:** Practice challenges are evaluated server-side using equivalent-answer matching and conceptual/output-prediction checks rather than executing untrusted user code in containers.
- **Projects Excluded in V1:** BuildStack V1 focuses on domains, roadmaps, curated resources, study notes, quizzes, and practice challenges; hands-on projects are not included in V1.
- **Security Posture:** BuildStack implements Firebase ID token verification, per-user MongoDB isolation (`firebaseUid`), exact-origin CORS, Helmet headers, and IP-based rate limiting, though no web deployment can guarantee immunity against all external or upstream threats.
