import { memo } from "react";

function WeatherAnimation({ condition }) {
  const normalized = condition?.toLowerCase() || "clear";

  const iconMap = {
    rain: "🌧️",
    snow: "❄️",
    clouds: "☁️",
    thunderstorm: "⛈️",
    drizzle: "🌦️",
    mist: "🌫️",
    fog: "🌫️",
    clear: "☀️",
  };

  return (
    <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-white/10 text-6xl shadow-inner backdrop-blur-xl">
      {iconMap[normalized] || iconMap.clear}
    </div>
  );
}

export default memo(WeatherAnimation);