import express from "express";
import { getWeather } from "../Controller/weatherController.js";

const router = express.Router();
router.post("/", getWeather);

export default router;
