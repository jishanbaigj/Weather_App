import { memo } from "react";
import GlassCard from "../common/GlassCard";
import { motion } from "framer-motion";
import WeatherAnimation from "../components/WeatherAnimation";
import Rain from "../components/Rain";
import Snow from "../components/Snow";
import FloatingClouds from "../components/FloatingClouds";
import SunGlow from "../components/SunGlow";

function CurrentWeather({ weather }) {
  if (!weather) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <GlassCard className="p-10 relative overflow-hidden">
        <div className="text-center relative z-10">
          {weather.weather[0].main === "Rain" && <Rain />}
          {weather.weather[0].main === "Snow" && <Snow />}
          {weather.weather[0].main === "Clouds" && <FloatingClouds />}
          {weather.weather[0].main === "Clear" && <SunGlow />}

          <WeatherAnimation condition={weather.weather[0].main} />

          <h2 className="text-7xl font-thin text-white">
            {Math.round(weather.main.temp)}°
          </h2>

          <h1 className="mt-3 text-4xl font-semibold text-white">
            {weather.name}
          </h1>

          <p className="mt-2 text-xl capitalize text-white/80">
            {weather.weather[0].description}
          </p>

          <p className="mt-5 text-white/70">
            H:{Math.round(weather.main.temp_max)}°
            {"  "}
            L:{Math.round(weather.main.temp_min)}°
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default memo(CurrentWeather);