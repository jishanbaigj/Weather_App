import { motion } from "framer-motion";

function WeatherDetails({ weather }) {
  if (!weather) return null;

  const details = [
    {
      icon: "💧",
      label: "Humidity",
      value: `${weather.main.humidity}%`,
    },
    {
      icon: "🌬",
      label: "Wind",
      value: `${weather.wind.speed} km/h`,
    },
    {
      icon: "🌡",
      label: "Feels Like",
      value: `${Math.round(weather.main.feels_like)}°`,
    },
    {
      icon: "☀",
      label: "Pressure",
      value: `${weather.main.pressure}`,
    },
  ];

  return (
    <div className="rounded-3xl bg-white/10 p-6 text-white shadow-xl backdrop-blur-xl">
      <div className="grid grid-cols-2 gap-5">
        {details.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center shadow-inner"
          >
            <div className="text-2xl">{item.icon}</div>
            <h4 className="mt-3 text-sm font-thin tracking-wide text-white/70">{item.label}</h4>
            <p className="mt-1 text-lg font-thin tracking-wide text-white">{item.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default WeatherDetails;