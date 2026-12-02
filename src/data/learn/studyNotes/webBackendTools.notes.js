export const webBackendToolsStudyNotes = [
  // ── Node.js (3) ───────────────────────────────────────────────────────────
  {
    id: "nodejs-event-loop-io",
    skillSlug: "nodejs",
    title: "Node.js Runtime & Non-Blocking I/O",
    explanation:
      "Node.js executes JavaScript on the V8 engine using a single-threaded event loop and delegates file, network, and DNS I/O to the libuv thread pool/OS kernel. This allows one server process to handle many concurrent connections efficiently.",
    keyConcepts: [
      "Single main JS call stack + asynchronous libuv I/O",
      "Prefer async/await (fs/promises) over blocking *Sync methods in request handlers",
      "ES Modules (import/export) vs CommonJS (require/module.exports)",
      "Streams process large files chunk by chunk without buffering everything in RAM",
    ],
    syntaxOrFormulas: {
      label: "Non-Blocking File Read",
      language: "javascript",
      code: `import { readFile } from "node:fs/promises";

const raw = await readFile("./config.json", "utf8");
const config = JSON.parse(raw);`,
    },
    example: {
      title: "Avoiding Blocking Loops in Request Handlers",
      language: "javascript",
      code: `import { readFile } from "node:fs/promises";

export async function loadTemplate(filePath) {
  // Non-blocking: other HTTP requests continue while disk I/O completes
  return await readFile(filePath, "utf8");
}`,
      explanation:
        "Using fs/promises keeps the event loop free to serve concurrent users while waiting for disk reads.",
    },
    commonMistakes: [
      "Calling fs.readFileSync or heavy CPU loops inside Express route handlers.",
      "Leaving unhandled Promise rejections without try/catch or error middleware.",
    ],
    keyTakeaways: [
      "Keep the main Node.js thread free of synchronous I/O.",
      "Use node:fs/promises and async/await for clean asynchronous server code.",
    ],
  },
  {
    id: "nodejs-env-config",
    skillSlug: "nodejs",
    title: "Environment Variables & Server Configuration",
    explanation:
      "Production Node.js services separate code from configuration using process.env variables for ports, database URIs, and API keys. Keeping secrets in untracked .env files prevents credential leaks.",
    keyConcepts: [
      "Read configuration from process.env with safe defaults for local dev",
      "Fail fast at startup if critical secrets (e.g. MONGO_URI) are missing",
      "Never commit .env or service-account JSON files to Git",
      "Handle SIGINT/SIGTERM for graceful database disconnection",
    ],
    syntaxOrFormulas: {
      label: "Validated Startup Config",
      language: "javascript",
      code: `const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  throw new Error("MONGO_URI environment variable is required");
}`,
    },
    example: {
      title: "Graceful Shutdown Handler",
      language: "javascript",
      code: `process.on("SIGTERM", async () => {
  console.log("Shutting down server...");
  await dbConnection.close();
  process.exit(0);
});`,
      explanation:
        "Closing database pools on SIGTERM prevents dropped in-flight writes during deployments or restarts.",
    },
    commonMistakes: [
      "Hardcoding database passwords or tokens in source files.",
      "Logging full process.env objects during debugging.",
    ],
    keyTakeaways: [
      "Validate required environment variables at boot time.",
      "Keep all secrets out of version control and server logs.",
    ],
  },
  {
    id: "nodejs-http-protocol",
    skillSlug: "nodejs",
    title: "HTTP Methods, Headers & Status Codes",
    explanation:
      "Backend APIs communicate over HTTP using standard methods, headers (Content-Type, Authorization), and status codes so clients know whether a request succeeded, failed validation, or lacked authentication.",
    keyConcepts: [
      "Idempotent reads/updates (GET, PUT, DELETE) vs resource creation (POST)",
      "2xx Success: 200 OK, 201 Created, 204 No Content",
      "4xx Client Errors: 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found",
      "5xx Server Errors: 500 Internal Server Error",
    ],
    syntaxOrFormulas: {
      label: "Standard JSON API Response",
      language: "javascript",
      code: `res.status(201).json({
  success: true,
  note: createdNote,
});`,
    },
    example: {
      title: "Distinguishing 401 vs 403",
      language: "javascript",
      code: `if (!req.user) {
  return res.status(401).json({ success: false, message: "Authentication required" });
}
if (resource.firebaseUid !== req.user.uid) {
  return res.status(403).json({ success: false, message: "Forbidden" });
}`,
      explanation:
        "401 means the caller is not authenticated; 403 means the caller is authenticated but not permitted to access that resource.",
    },
    commonMistakes: [
      "Returning HTTP 200 OK with { error: ... } instead of appropriate 4xx/5xx status codes.",
      "Using GET requests to mutate or delete database records.",
    ],
    keyTakeaways: [
      "Use accurate HTTP methods and status codes so clients handle errors predictably.",
      "Never leak stack traces in production 500 JSON responses.",
    ],
  },

  // ── Express.js (3) ────────────────────────────────────────────────────────
  {
    id: "express-routing-controllers",
    skillSlug: "expressjs",
    title: "Modular Routing & Controller Separation",
    explanation:
      "Express.Router() groups related endpoints—such as /api/notes or /api/roadmaps—into focused route files, while controllers handle request validation, business logic, and responses.",
    keyConcepts: [
      "Mount feature routers in app.js with app.use('/api/notes', noteRoutes)",
      "Route parameters (/api/notes/:id) via req.params and query filters via req.query",
      "express.json({ limit: '1mb' }) parses JSON bodies safely",
      "Keep routes thin and move logic into controller functions",
    ],
    syntaxOrFormulas: {
      label: "Express Router Module",
      language: "javascript",
      code: `import { Router } from "express";
const router = Router();

router.get("/", getNotes);
router.post("/", createNote);
router.delete("/:id", deleteNote);

export default router;`,
    },
    example: {
      title: "Validating Route Inputs in a Controller",
      language: "javascript",
      code: `export async function createNote(req, res, next) {
  try {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title) {
      return res.status(400).json({ success: false, message: "Title is required." });
    }
    const note = await Note.create({ firebaseUid: req.user.uid, title });
    return res.status(201).json({ success: true, note });
  } catch (err) {
    return next(err);
  }
}`,
      explanation:
        "Checking typeof and trimming inputs prevents invalid types or blank strings from reaching Mongoose, and next(err) delegates unexpected failures.",
    },
    commonMistakes: [
      "Putting all routes and database queries directly inside server.js.",
      "Trusting req.body.firebaseUid instead of req.user.uid from verified auth middleware.",
    ],
    keyTakeaways: [
      "Separate app setup, route definitions, middleware, and controllers.",
      "Always validate and bound req.body fields before database writes.",
    ],
  },
  {
    id: "express-middleware-errors",
    skillSlug: "expressjs",
    title: "Middleware Pipelines, CORS & Error Handling",
    explanation:
      "Express processes every request through an ordered pipeline of middleware functions (req, res, next). Security middleware, CORS allowlists, 404 handlers, and 4-argument error handlers ensure consistent behavior.",
    keyConcepts: [
      "Middleware signature: (req, res, next) — call next() to continue or send a response",
      "CORS allowlists restrict which browser origins can call the API",
      "404 catch-all middleware runs after all valid routes",
      "Error-handling middleware requires 4 parameters: (err, req, res, next)",
    ],
    syntaxOrFormulas: {
      label: "Centralized Error Middleware",
      language: "javascript",
      code: `export function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: status === 500 ? "Internal server error" : err.message,
  });
}`,
    },
    example: {
      title: "Route-Level Auth Guard",
      language: "javascript",
      code: `router.use(verifyToken); // Every route below requires a valid token
router.get("/", getNotifications);
router.patch("/read-all", markAllAsRead);`,
      explanation:
        "Applying router.use(verifyToken) ensures no endpoint in the router can accidentally skip authentication.",
    },
    commonMistakes: [
      "Using app.use(cors()) with wildcard '*' alongside credentials: true.",
      "Omitting the 4th parameter in errorHandler(err, req, res, next), which stops Express from treating it as an error handler.",
    ],
    keyTakeaways: [
      "Order middleware intentionally: CORS -> JSON parser -> routes -> 404 -> errorHandler.",
      "Forward async errors with next(err) so responses never hang.",
    ],
  },
  {
    id: "express-auth-ownership",
    skillSlug: "expressjs",
    title: "Token Authentication & Data Ownership",
    explanation:
      "Protected Express endpoints verify the Authorization: Bearer <token> header using Firebase Admin SDK and attach the verified uid to req.user. Every query and mutation must scope by req.user.uid.",
    keyConcepts: [
      "Extract Bearer token from req.headers.authorization",
      "Verify token signature and expiration server-side via admin.auth().verifyIdToken()",
      "Scope find/update/delete queries by { _id: id, firebaseUid: req.user.uid }",
      "Never accept user identity from request body or query params",
    ],
    syntaxOrFormulas: {
      label: "Ownership-Scoped Query",
      language: "javascript",
      code: `const deleted = await Note.findOneAndDelete({
  _id: req.params.id,
  firebaseUid: req.user.uid,
});`,
    },
    example: {
      title: "Server-Side Quiz Scoring",
      language: "javascript",
      code: `// Strip correctIndex before sending quiz to client:
const quiz = await Quiz.findOne({ quizId }).select("-questions.correctIndex");
// On POST /submit, compare submitted selectedIndex against DB correctIndex on the server.`,
      explanation:
        "Never trusting client-computed scores prevents users from tampering with quiz results via API requests.",
    },
    commonMistakes: [
      "Querying Note.findById(req.params.id) without checking note.firebaseUid === req.user.uid.",
      "Returning sensitive fields like correctIndex or acceptedAnswers in GET responses.",
    ],
    keyTakeaways: [
      "Derive user identity exclusively from verified tokens.",
      "Always enforce ownership and server-side grading on the backend.",
    ],
  },

  // ── MongoDB (3) ───────────────────────────────────────────────────────────
  {
    id: "mongodb-documents-crud",
    skillSlug: "mongodb",
    title: "Documents, Collections & CRUD Operations",
    explanation:
      "MongoDB stores records as flexible JSON-like BSON documents grouped into collections. Mongoose adds schema structure, type casting, and validation on top of MongoDB CRUD operations.",
    keyConcepts: [
      "Documents (BSON objects) belong to Collections inside a Database",
      "Create: Model.create() or upsert via findOneAndUpdate(..., { upsert: true })",
      "Read: find(), findOne(), .select() projections, and .sort()",
      "Update & Delete: findOneAndUpdate({ $set: ... }), deleteOne(), deleteMany()",
    ],
    syntaxOrFormulas: {
      label: "Atomic Upsert with $setOnInsert",
      language: "javascript",
      code: `const user = await User.findOneAndUpdate(
  { firebaseUid: uid },
  { $setOnInsert: { firebaseUid: uid, email, name } },
  { new: true, upsert: true, runValidators: true }
);`,
    },
    example: {
      title: "Idempotent User Sync",
      language: "javascript",
      code: `// Safe even if two sign-in requests arrive concurrently:
const profile = await User.findOneAndUpdate(
  { firebaseUid: uid },
  { $setOnInsert: { firebaseUid: uid, email } },
  { new: true, upsert: true, setDefaultsOnInsert: true }
);`,
      explanation:
        "Using $setOnInsert with upsert: true creates the user on first login without overwriting existing profile fields on later logins.",
    },
    commonMistakes: [
      "Forgetting { runValidators: true } on findOneAndUpdate, which skips schema validation by default.",
      "Returning full documents without checking whether sensitive fields should be excluded.",
    ],
    keyTakeaways: [
      "Use atomic operators ($set, $setOnInsert) for safe concurrent updates.",
      "Always pass runValidators: true on update queries.",
    ],
  },
  {
    id: "mongodb-schema-modeling",
    skillSlug: "mongodb",
    title: "Schema Design: Embedding vs Referencing",
    explanation:
      "Good MongoDB schema design balances read speed with document size limits (16 MB max). Embed small, tightly coupled data (like user links or enrolled roadmaps); reference unbounded collections (like Notes, QuizAttempts, Notifications) via firebaseUid.",
    keyConcepts: [
      "Embed bounded arrays owned by one document (e.g. user.enrolledRoadmaps)",
      "Separate unbounded or independently queried records into their own collection",
      "Enforce maxlength, min/max, and enum rules in Mongoose schemas",
      "Use timestamps: true for automatic createdAt and updatedAt fields",
    ],
    syntaxOrFormulas: {
      label: "Bounded Sub-Schema",
      language: "javascript",
      code: `const noteSchema = new Schema({
  firebaseUid: { type: String, required: true, index: true },
  title: { type: String, required: true, maxlength: 200 },
  targetType: { type: String, enum: ["skill", "roadmap", "general"], default: "general" },
}, { timestamps: true });`,
    },
    example: {
      title: "Why Notes Use a Separate Collection",
      language: "javascript",
      code: `// Notes can grow large (up to 20,000 chars each) and are paginated/filtered independently:
const notes = await Note.find({ firebaseUid: uid }).sort({ createdAt: -1 });`,
      explanation:
        "Keeping Notes in their own collection prevents the User document from bloating and supports fast sorted queries.",
    },
    commonMistakes: [
      "Embedding unbounded logs or attempts inside User until the document hits the 16 MB limit.",
      "Omitting array length validators on user-editable arrays like skills or links.",
    ],
    keyTakeaways: [
      "Embed small bounded subdocuments; reference unbounded collections.",
      "Validate string lengths, enums, and array caps at the schema layer.",
    ],
  },
  {
    id: "mongodb-indexes-queries",
    skillSlug: "mongodb",
    title: "Indexing & Query Performance",
    explanation:
      "Without indexes, MongoDB must scan every document in a collection (COLLSCAN). Defining single-field and compound indexes on frequent filter and sort fields keeps queries fast as collections grow.",
    keyConcepts: [
      "Single-field index (index: true) and unique constraints (unique: true)",
      "Compound indexes match equality filters followed by sort order",
      "Regex searches should escape user input to avoid ReDoS",
      "Project only needed fields with .select() to reduce network payload",
    ],
    syntaxOrFormulas: {
      label: "Compound Index for User History",
      language: "javascript",
      code: `quizAttemptSchema.index({ firebaseUid: 1, quizId: 1, createdAt: -1 });`,
    },
    example: {
      title: "Safe Case-Insensitive Search Filter",
      language: "javascript",
      code: `const safe = search.replace(/[.*+?^$\{\}()|[\\]\\\\]/g, "\\\\$&");
const notes = await Note.find({
  firebaseUid: req.user.uid,
  title: { $regex: safe, $options: "i" },
});`,
      explanation:
        "Escaping regex metacharacters prevents malformed user queries from crashing or stalling MongoDB regex evaluation.",
    },
    commonMistakes: [
      "Passing raw unescaped user strings directly into $regex.",
      "Creating indexes on every field (which slows down writes unnecessarily).",
    ],
    keyTakeaways: [
      "Index the exact fields you filter and sort on (like firebaseUid + createdAt).",
      "Always escape user search strings before $regex.",
    ],
  },

  // ── SQL (3) ───────────────────────────────────────────────────────────────
  {
    id: "sql-select-filtering",
    skillSlug: "sql",
    title: "Relational Tables, SELECT & Filtering",
    explanation:
      "SQL databases store structured data in tables with typed columns and rows. The SELECT statement retrieves columns, WHERE filters rows, and ORDER BY + LIMIT control sorting and pagination.",
    keyConcepts: [
      "Execution order: FROM -> WHERE -> SELECT -> ORDER BY -> LIMIT",
      "Filtering operators: =, <>, <, >, BETWEEN, IN, LIKE, IS NULL",
      "NULL represents missing/unknown data (use IS NULL, never = NULL)",
      "Parameterized queries ($1, ?) prevent SQL injection",
    ],
    syntaxOrFormulas: {
      label: "Filtered & Sorted Query",
      language: "sql",
      code: `SELECT id, title, difficulty
FROM skills
WHERE level = 'Beginner' AND lessons >= 20
ORDER BY title ASC
LIMIT 10;`,
    },
    example: {
      title: "Handling NULL Values Properly",
      language: "sql",
      code: `SELECT email, last_active_at
FROM users
WHERE last_active_at IS NOT NULL
ORDER BY last_active_at DESC;`,
      explanation:
        "Because comparisons with NULL evaluate to UNKNOWN, IS NOT NULL is required to filter populated timestamps.",
    },
    commonMistakes: [
      "Writing WHERE col = NULL instead of WHERE col IS NULL.",
      "Interpolating user input into SQL strings instead of using bound parameters.",
    ],
    keyTakeaways: [
      "Always use parameterized queries for user-supplied values.",
      "Remember that NULL requires IS NULL / IS NOT NULL.",
    ],
  },
  {
    id: "sql-joins-relationships",
    skillSlug: "sql",
    title: "Primary Keys, Foreign Keys & JOINs",
    explanation:
      "Relational schemas normalize entities into separate tables linked by primary and foreign keys. JOIN clauses recombine related rows across tables based on matching key columns.",
    keyConcepts: [
      "PRIMARY KEY uniquely identifies each row; FOREIGN KEY enforces referential integrity",
      "INNER JOIN returns only rows with matches in both tables",
      "LEFT JOIN keeps all rows from the left table and fills unmatched right columns with NULL",
      "Many-to-many relationships (e.g. domains <-> skills) use a junction table",
    ],
    syntaxOrFormulas: {
      label: "LEFT JOIN Example",
      language: "sql",
      code: `SELECT s.name, COUNT(r.id) AS resource_count
FROM skills s
LEFT JOIN resources r ON r.skill_id = s.id
GROUP BY s.id, s.name;`,
    },
    example: {
      title: "Many-to-Many Domain–Skill Query",
      language: "sql",
      code: `SELECT d.title AS domain_name, s.name AS skill_name
FROM domains d
INNER JOIN domain_skills ds ON ds.domain_id = d.id
INNER JOIN skills s ON s.id = ds.skill_id
WHERE d.slug = 'data-science';`,
      explanation:
        "A junction table (domain_skills) lets shared skills like Python and SQL belong to multiple domains without duplicating skill rows.",
    },
    commonMistakes: [
      "Using INNER JOIN when you still want parent rows that have zero child records (use LEFT JOIN).",
      "Omitting the ON condition, producing a Cartesian product.",
    ],
    keyTakeaways: [
      "Use junction tables for many-to-many relationships.",
      "Choose INNER JOIN vs LEFT JOIN deliberately based on whether unmatched rows should appear.",
    ],
  },
  {
    id: "sql-aggregations-window",
    skillSlug: "sql",
    title: "Aggregations, GROUP BY & HAVING",
    explanation:
      "Aggregate functions—COUNT, SUM, AVG, MIN, MAX—summarize sets of rows. GROUP BY partitions rows into buckets, while HAVING filters groups after aggregation.",
    keyConcepts: [
      "COUNT(*) counts all rows; COUNT(col) ignores NULL values",
      "WHERE filters individual rows before grouping; HAVING filters groups after grouping",
      "Every non-aggregated column in SELECT must appear in GROUP BY",
      "Window functions (ROW_NUMBER() OVER (...)) rank rows without collapsing groups",
    ],
    syntaxOrFormulas: {
      label: "GROUP BY with HAVING",
      language: "sql",
      code: `SELECT category, COUNT(*) AS skill_count
FROM skills
WHERE status = 'published'
GROUP BY category
HAVING COUNT(*) >= 3
ORDER BY skill_count DESC;`,
    },
    example: {
      title: "Average Quiz Score per User",
      language: "sql",
      code: `SELECT user_id, ROUND(AVG(percentage), 1) AS avg_score, COUNT(*) AS attempts
FROM quiz_attempts
GROUP BY user_id
HAVING COUNT(*) >= 2;`,
      explanation:
        "WHERE cannot test AVG(percentage) or COUNT(*), so HAVING filters users with at least two attempts after grouping.",
    },
    commonMistakes: [
      "Putting aggregate conditions like COUNT(*) > 1 inside WHERE instead of HAVING.",
      "Selecting columns that are neither aggregated nor listed in GROUP BY.",
    ],
    keyTakeaways: [
      "Filter rows with WHERE, then filter aggregated buckets with HAVING.",
      "Use COUNT(col) when you want to exclude NULL values.",
    ],
  },

  // ── Git & GitHub (3) ──────────────────────────────────────────────────────
  {
    id: "git-core-workflow",
    skillSlug: "git",
    title: "Repositories, Staging & Clean Commits",
    explanation:
      "Git tracks project history as a directed graph of snapshots (commits). Understanding the three local areas—working directory, staging area (index), and repository history—lets you craft focused, reversible commits.",
    keyConcepts: [
      "Working tree -> git add (staging area) -> git commit (snapshot)",
      "git status and git diff inspect exact changes before committing",
      ".gitignore prevents node_modules, build outputs, and .env secrets from being tracked",
      "Write atomic commits that represent one logical change",
    ],
    syntaxOrFormulas: {
      label: "Daily Commit Workflow",
      language: "bash",
      code: `git status
git diff
git add src/data/learn/skills.data.js
git commit -m "Normalize unified skills catalog"`,
    },
    example: {
      title: "Excluding Secrets with .gitignore",
      language: "gitignore",
      code: `node_modules/
.next/
.env
.env.local
server/.env`,
      explanation:
        "Ignoring .env files at the root and server levels protects API keys and database credentials from accidental commits.",
    },
    commonMistakes: [
      "Running git add . blindly without reviewing git status or git diff first.",
      "Committing .env credentials or generated build folders.",
    ],
    keyTakeaways: [
      "Inspect changes with git status and git diff before staging.",
      "Keep commits small, descriptive, and secret-free.",
    ],
  },
  {
    id: "git-branching-merging",
    skillSlug: "git",
    title: "Branching, Merging & Resolving Conflicts",
    explanation:
      "Branches are lightweight pointers to commits that let you build features or fixes in isolation without destabilizing main. When two branches edit the same lines, Git pauses the merge so you can choose the correct code.",
    keyConcepts: [
      "Create and switch branches with git switch -c feature/name",
      "Fast-forward merge vs three-way merge commit",
      "Conflict markers (<<<<<<<, =======, >>>>>>>) show both versions clearly",
      "After resolving conflicts, stage the file and complete the commit",
    ],
    syntaxOrFormulas: {
      label: "Feature Branch Lifecycle",
      language: "bash",
      code: `git switch -c feat/roadmap-curricula
# make edits and commit
git switch main
git merge feat/roadmap-curricula`,
    },
    example: {
      title: "Resolving a Merge Conflict Marker",
      language: "text",
      code: `${"<".repeat(7)} HEAD
const limit = 10;
${"=".repeat(7)}
const limit = 20;
${">".repeat(7)} feat/pagination
# Keep the intended line, remove all three marker lines, then run:
# git add <file> && git commit`,
      explanation:
        "Git never guesses which conflicting line wins; deleting the markers and committing records the intentional resolution.",
    },
    commonMistakes: [
      "Leaving conflict markers (<<<<<<<) in code and committing broken syntax.",
      "Developing large unrelated changes directly on main.",
    ],
    keyTakeaways: [
      "Use a separate branch per task or milestone.",
      "Read both sides of every conflict marker carefully before staging.",
    ],
  },
  {
    id: "git-github-collaboration",
    skillSlug: "git",
    title: "Remotes, Pull Requests & Safe Recovery",
    explanation:
      "GitHub hosts remote repositories for backup, code review, and pull requests (PRs). Knowing how to fetch, pull, and safely inspect history prevents accidental data loss.",
    keyConcepts: [
      "git fetch downloads remote updates without modifying local files; git pull fetches and merges",
      "Pull requests enable diff review and automated checks before merging to main",
      "git restore <file> discards unstaged edits; git revert creates a safe undo commit",
      "Avoid git push --force on shared branches",
    ],
    syntaxOrFormulas: {
      label: "Syncing & Safe Undo",
      language: "bash",
      code: `git fetch origin
git pull --ff-only origin main
git revert <commit-hash>`,
    },
    example: {
      title: "Inspecting Commit History Before Reverting",
      language: "bash",
      code: `git log --oneline -n 5
git show <commit-hash> --stat`,
      explanation:
        "git log --oneline and git show verify what a commit changed before using git revert to undo it safely on shared history.",
    },
    commonMistakes: [
      "Running git reset --hard on uncommitted work you still need.",
      "Force-pushing rewritten history onto a shared main branch.",
    ],
    keyTakeaways: [
      "Use git revert to undo pushed commits without rewriting shared history.",
      "Review PR diffs thoroughly before merging.",
    ],
  },
];
