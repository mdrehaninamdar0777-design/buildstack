/**
 * Centralized Express Error Handling Middleware.
 * Ensures error details, stack traces, and internal secrets are not leaked to clients.
 */
export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || (res.statusCode !== 200 ? res.statusCode : 500);
  let message = err.message || "Internal server error";

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID format";
  } else if (err.name === "ValidationError") {
    statusCode = 400;
    const details = Object.values(err.errors || {}).map((e) => e.message);
    message = details.length > 0 ? details.join(", ") : "Validation failed";
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON payload";
  }

  const isProduction = process.env.NODE_ENV === "production";

  // Log error internally on the server
  console.error(`[Server Error] ${req.method} ${req.originalUrl}:`, err.message || err);

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 && isProduction ? "Internal server error" : message,
    ...(isProduction ? {} : { stack: err.stack }),
  });
}
