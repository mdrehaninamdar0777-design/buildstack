import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import healthRoutes from "./routes/healthRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import roadmapRoutes from "./routes/roadmapRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import practiceRoutes from "./routes/practiceRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const DEV_ORIGINS = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:3001",
];

/**
 * Parses, validates, and deduplicates comma-separated CORS origins from CLIENT_URL.
 * Rejects wildcards, non-HTTP(S) protocols, and origins containing paths/queries.
 */
export function buildAllowedOrigins({
  clientUrl = process.env.CLIENT_URL,
  nodeEnv = process.env.NODE_ENV,
} = {}) {
  const isProduction = nodeEnv === "production";
  const rawEntries = typeof clientUrl === "string"
    ? clientUrl.split(",").map((entry) => entry.trim()).filter(Boolean)
    : [];

  const originSet = new Set();

  for (const entry of rawEntries) {
    if (entry === "*" || entry.includes("*")) {
      throw new Error(
        `[CORS Config Error] Wildcard origins are not permitted in CLIENT_URL: "${entry}"`
      );
    }

    let parsed;
    try {
      parsed = new URL(entry);
    } catch {
      throw new Error(
        `[CORS Config Error] Invalid origin URL in CLIENT_URL: "${entry}"`
      );
    }

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error(
        `[CORS Config Error] Unsupported protocol in CLIENT_URL: "${entry}"`
      );
    }

    if (
      (parsed.pathname && parsed.pathname !== "/") ||
      parsed.search ||
      parsed.hash
    ) {
      throw new Error(
        `[CORS Config Error] CLIENT_URL entries must be exact origins without paths or queries: "${entry}"`
      );
    }

    originSet.add(parsed.origin);
  }

  if (isProduction && originSet.size === 0) {
    throw new Error(
      "[CORS Config Error] CLIENT_URL must be configured with at least one valid origin in production."
    );
  }

  if (!isProduction) {
    for (const devOrigin of DEV_ORIGINS) {
      originSet.add(devOrigin);
    }
  }

  return originSet;
}

const allowedOrigins = buildAllowedOrigins();

const app = express();

// Trust exactly 1 reverse proxy hop (Render's load balancer) so req.ip uses
// the proxy-appended client IP and cannot be spoofed via X-Forwarded-For.
app.set("trust proxy", 1);

// Security headers compatible with cross-origin Vercel -> Render API requests
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no Origin header (e.g., server-to-server, curl, health checks)
    if (!origin) return callback(null, true);

    if (allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    console.warn(`[CORS] Rejected request from disallowed origin: ${origin}`);
    return callback(null, false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.options("*", cors(corsOptions));
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));

// Health endpoint mounted before general rate limiting so platform probes are never throttled
app.use("/api", healthRoutes);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.API_RATE_LIMIT_MAX) || 300,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      message: "Too many requests. Please wait a moment and try again.",
    });
  },
});

app.use("/api", apiLimiter);

// Protected / domain routes
app.use("/api/users", userRoutes);
app.use("/api/roadmaps", roadmapRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/practice", practiceRoutes);
app.use("/api/notifications", notificationRoutes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

export default app;
