import { logError } from "../utils/logger.js";

export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const responseMessage =
    err.expose && err.message ? err.message : "Internal server error";

  logError("Unhandled request error", {
    traceId: req.traceId,
    method: req.method,
    path: req.originalUrl,
    statusCode,
    errorMessage: err.message,
    stack: err.stack,
  });

  res.status(statusCode).json({
    error: responseMessage,
    traceId: req.traceId,
  });
}
