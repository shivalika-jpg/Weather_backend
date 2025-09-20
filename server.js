import express from "express";
import cors from "cors";
import weatherRoute from "./Routes/weatherRoute.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/weather", weatherRoute);
const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
