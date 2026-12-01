import express from "express";
import cors from "cors";
import healthRoutes from "./routes/healthRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import roadmapRoutes from "./routes/roadmapRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import practiceRoutes from "./routes/practiceRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Allowed origins for CORS (Next.js development and configured client URLs)
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:3001",
].filter(Boolean);

// CORS configuration shared between the main middleware and preflight handler
const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or server-to-server)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    // Log rejected origins in development to aid debugging
    console.warn(`[CORS] Rejected request from disallowed origin: ${origin}`);
    // Pass null as the error (not an Error object) so the cors package simply
    // omits the CORS headers without forwarding an error to the Express error
    // handler — the browser will block the response due to missing CORS headers.
    return callback(null, false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Explicit OPTIONS preflight handler — must come before the main CORS middleware
// so that cross-origin preflight requests are responded to immediately.
app.options("*", cors(corsOptions));

// CORS Middleware
app.use(cors(corsOptions));

// JSON request body parser
app.use(express.json({ limit: "1mb" }));

// Routes
app.use("/api", healthRoutes);
app.use("/api/users", userRoutes);
app.use("/api/roadmaps", roadmapRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/practice", practiceRoutes);
app.use("/api/notifications", notificationRoutes);

// 404 Route Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized Error Handling Middleware
app.use(errorHandler);

export default app;
