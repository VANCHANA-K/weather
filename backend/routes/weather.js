import express from "express";
import { getWeather } from "../services/weatherService.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  const city = req.query.city?.trim();

  if (!city) {
    const error = new Error("City is required.");
    error.statusCode = 400;
    error.expose = true;
    return next(error);
  }

  try {
    const data = await getWeather(city, req.traceId);

    return res.json({
      traceId: req.traceId,
      data,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
