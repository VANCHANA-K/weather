import "dotenv/config";
import cors from "cors";
import express from "express";
import { errorHandler } from "./middleware/errorHandler.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { traceIdMiddleware } from "./middleware/traceId.js";
import weatherRoutes from "./routes/weather.js";
import { logInfo } from "./utils/logger.js";

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());
app.use(traceIdMiddleware);
app.use(requestLogger);

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "weather-backend",
    timestamp: new Date().toISOString(),
    traceId: req.traceId,
  });
});

app.use("/api/weather", weatherRoutes);

app.use((req, _res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  error.expose = true;
  next(error);
});

app.use(errorHandler);

app.listen(PORT, () => {
  logInfo("Server started", {
    port: PORT,
    service: "weather-backend",
    environment: process.env.NODE_ENV || "development",
  });
});
