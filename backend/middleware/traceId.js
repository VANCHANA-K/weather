import crypto from "crypto";

export function traceIdMiddleware(req, res, next) {
  const incomingTraceId = req.header("x-trace-id");
  const traceId = incomingTraceId || crypto.randomUUID();

  req.traceId = traceId;
  res.setHeader("x-trace-id", traceId);

  next();
}
