import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL =
  import.meta.env.VITE_BASE_URL || "https://api.openweathermap.org/data/2.5";

function ensureApiKey() {
  if (!API_KEY || API_KEY === "your_openweather_api_key_here") {
    throw new Error("Missing VITE_WEATHER_API_KEY in .env");
  }
}

async function request(path, params) {
  ensureApiKey();

  const response = await axios.get(`${BASE_URL}${path}`, {
    params: {
      ...params,
      units: "metric",
      appid: API_KEY,
    },
  });

  return response.data;
}

export function getWeatherByCity(city) {
  return request("/weather", { q: city });
}

export function getWeatherByCoords(lat, lon) {
  return request("/weather", { lat, lon });
}

export function getForecastByCity(city) {
  return request("/forecast", { q: city });
}

export function getForecastByCoords(lat, lon) {
  return request("/forecast", { lat, lon });
}