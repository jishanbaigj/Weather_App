import { memo } from "react";
import { motion } from "framer-motion";
import GlassCard from "../common/GlassCard";
import { getWeatherIcon } from "../utils/weatherIcons";

function DailyForecast({ forecast }) {
  if (!forecast) return null;

  const daily = forecast.list.filter((_, index) => index % 8 === 0);

  return (
    <div>
      <h2 className="mb-4 text-xl font-thin tracking-wide text-white">
        7-Day Forecast
      </h2>

      <div className="space-y-3">
        {daily.map((day, index) => (
          <motion.div
            key={day.dt}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <GlassCard className="flex items-center justify-between p-5 text-white">
            <span className="text-lg font-thin tracking-wide text-white">
              {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                weekday: "long",
              })}
            </span>

            <div className="flex items-center justify-center">
              {getWeatherIcon(day.weather[0].main)}
            </div>

            <div className="flex gap-4 text-lg">
              <span>{Math.round(day.main.temp_max)}°</span>
              <span className="text-white/70">{Math.round(day.main.temp_min)}°</span>
            </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default memo(DailyForecast);