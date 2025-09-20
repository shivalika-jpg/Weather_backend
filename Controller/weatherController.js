import axios from "axios";

export const getWeather = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: "Latitude and longitude are required" });
    }
    const today = new Date().toISOString().split("T")[0];
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_mean,relative_humidity_2m_max,wind_speed_10m_mean,precipitation_sum,sunrise,sunset,daylight_duration&timezone=auto&start_date=${today}&end_date=${today}`;

    const response = await axios.get(url);

    res.json(response.data);
  } catch (error) {
    console.error("Weather API error:", error.message);
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
};