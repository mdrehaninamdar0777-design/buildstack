import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

/**
 * @route   GET /api/health
 * @desc    Health and MongoDB readiness check returning minimal, non-sensitive status
 * @access  Public
 */
router.get("/health", (req, res) => {
  const isDbReady = mongoose.connection.readyState === 1;
  const statusCode = isDbReady ? 200 : 503;

  return res.status(statusCode).json({
    status: isDbReady ? "ok" : "degraded",
    message: isDbReady ? "BuildStack API is running" : "Database unavailable",
    database: isDbReady ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

export default router;
