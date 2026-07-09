import { createElement } from "react";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
} from "lucide-react";

export const getWeatherIcon = (condition) => {
  const normalized = condition?.toLowerCase() || "clear";

  switch (normalized) {
    case "clear":
      return createElement(Sun, { size: 24, className: "text-white" });
    case "clouds":
      return createElement(Cloud, { size: 24, className: "text-white" });
    case "rain":
    case "drizzle":
      return createElement(CloudRain, { size: 24, className: "text-white" });
    case "snow":
      return createElement(CloudSnow, { size: 24, className: "text-white" });
    case "thunderstorm":
      return createElement(CloudLightning, { size: 24, className: "text-white" });
    case "mist":
    case "fog":
      return createElement(CloudFog, { size: 24, className: "text-white" });
    default:
      return createElement(Sun, { size: 24, className: "text-white" });
  }
};
