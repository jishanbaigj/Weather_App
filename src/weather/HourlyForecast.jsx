import { memo } from "react";
import { motion } from "framer-motion";
import GlassCard from "../common/GlassCard";
import { getWeatherIcon } from "../utils/weatherIcons";

function HourlyForecast({ forecast }) {
  if (!forecast) return null;

  const hourly = forecast.list.slice(0, 8);

  return (
    <div>
      <h2 className="mb-4 text-xl font-thin tracking-wide text-white">
        Hourly Forecast
      </h2>

      <div className="overflow-x-auto">
        <div className="flex gap-4">
          {hourly.map((item) => (
            <motion.div
              key={item.dt}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
            >
              <GlassCard className="min-w-[110px] p-4 text-center">
                <p className="text-sm text-white/70">
                  {new Date(item.dt * 1000).toLocaleTimeString([], {
                    hour: "numeric",
                  })}
                </p>

                <div className="my-3 flex justify-center">
                  {getWeatherIcon(item.weather[0].main)}
                </div>

                <h2 className="mt-1 text-lg font-thin tracking-wide text-white">
                  {Math.round(item.main.temp)}°
                </h2>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(HourlyForecast);