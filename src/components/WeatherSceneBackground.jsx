import { motion } from "framer-motion";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudFog,
  Moon,
  Zap,
} from "lucide-react";
import "./WeatherSceneBackground.css";

export default function WeatherSceneBackground({
  condition = "sunny",
  temperature = 28,
  isDay = true,
}) {
  const weather = condition.toLowerCase();

  const type = getWeatherType(weather, temperature, isDay);

  return (
    <div className={`weather-scene ${type}`}>
      <div className="sky-gradient" />
      <div className="atmosphere-overlay" />
      <div className="light-overlay" aria-hidden="true" />

      {type === "sunny" && <SunnyScene />}
      {type === "cloudy" && <CloudyScene />}
      {type === "rainy" && <RainScene />}
      {type === "storm" && <StormScene />}
      {type === "snow" && <SnowScene />}
      {type === "fog" && <FogScene />}
      {type === "night" && <NightScene />}

      <div className="scene-overlay" />
    </div>
  );
}

function getWeatherType(weather, temperature, isDay) {
  if (!isDay) return "night";

  if (
    weather.includes("thunder") ||
    weather.includes("storm") ||
    weather.includes("lightning")
  ) {
    return "storm";
  }

  if (
    weather.includes("rain") ||
    weather.includes("drizzle") ||
    weather.includes("shower")
  ) {
    return "rainy";
  }

  if (weather.includes("snow") || weather.includes("sleet")) {
    return "snow";
  }

  if (
    weather.includes("fog") ||
    weather.includes("mist") ||
    weather.includes("haze") ||
    weather.includes("smoke")
  ) {
    return "fog";
  }

  if (
    weather.includes("cloud") ||
    weather.includes("overcast") ||
    weather.includes("partly")
  ) {
    return "cloudy";
  }

  if (temperature >= 32) return "sunny";

  return "sunny";
}

function SunnyScene() {
  return (
    <>
      <motion.div
        className="big-sun"
        animate={{
          rotate: 360,
          scale: [1, 1.03, 1],
        }}
        transition={{
          rotate: { duration: 40, repeat: Infinity, ease: "linear" },
          scale: { duration: 6, repeat: Infinity, ease: [0.22,0.87,0.3,1] },
        }}
      >
        <Sun size={150} strokeWidth={1.4} />
      </motion.div>

      <div className="sun-rays" />

      {/* fewer, subtler light particles for realism */}
      {[...Array(18)].map((_, i) => (
        <motion.span
          key={i}
          className="light-particle"
          style={{ left: `${10 + Math.random() * 80}%`, top: `${5 + Math.random() * 40}%` }}
          animate={{ y: [-8, 8, -8], opacity: [0.12, 0.7, 0.12], x: [0, 6, 0] }}
          transition={{ duration: 6 + Math.random() * 8, repeat: Infinity, ease: [0.22,0.87,0.3,1], delay: Math.random() * 3 }}
        />
      ))}
    </>
  );
}

function CloudyScene() {
  const layers = [0.22, 0.36, 0.5, 0.7, 0.9, 1.1];
  return (
    <>
      {layers.map((depth, i) => (
        <motion.div
          key={i}
          className={`real-cloud cloud-${i + 1}`}
          style={{
            opacity: 0.65 - depth * 0.18,
            filter: `blur(${Math.min(depth * 12, 18)}px)`,
            transform: `scale(${1 + depth * 0.06})`,
          }}
          animate={{ x: ["-40vw", "120vw"] }}
          transition={{ duration: 30 + i * 18 * (1 / depth), repeat: Infinity, ease: [0.22,0.87,0.3,1], delay: -i * 4 }}
        >
          <Cloud size={140 + i * 20} strokeWidth={1.1} />
        </motion.div>
      ))}
    </>
  );
}

function RainScene() {
  return (
    <>
      <CloudyScene />

      {/* moderated raindrops for realism + splash handled by overlay */}
      {[...Array(60)].map((_, i) => (
        <motion.span
          key={i}
          className="rain-drop"
          style={{ left: `${Math.random() * 100}%`, top: `${-10 + Math.random() * 6}vh` }}
          animate={{ y: ["-5vh", "110vh"], opacity: [0.12, 0.9] }}
          transition={{ duration: 0.65 + Math.random() * 0.6, repeat: Infinity, ease: [0.22,0.87,0.3,1], delay: Math.random() * 1.2 }}
        />
      ))}

      <CloudRain className="main-weather-icon" size={140} strokeWidth={1.2} />
    </>
  );
}

function StormScene() {
  return (
    <>
      <RainScene />

      <motion.div
        className="lightning-flash"
        animate={{ opacity: [0, 0.0, 0.9, 0] }}
        transition={{ duration: 5.6, repeat: Infinity, repeatDelay: 3, ease: [0.22,0.87,0.3,1] }}
      />

      <motion.div
        className="storm-bolt"
        animate={{ opacity: [0, 1, 0], scale: [0.95, 1.08, 1] }}
        transition={{ duration: 0.65, repeat: Infinity, repeatDelay: 4.5, ease: [0.22,0.87,0.3,1] }}
      >
        <Zap size={110} fill="currentColor" />
      </motion.div>
    </>
  );
}

function SnowScene() {
  return (
    <>
      <CloudSnow className="main-weather-icon" size={140} strokeWidth={1.2} />

      {[...Array(60)].map((_, i) => (
        <motion.span
          key={i}
          className="snow-flake"
          style={{ left: `${Math.random() * 100}%`, width: `${4 + Math.random() * 6}px`, height: `${4 + Math.random() * 6}px` }}
          animate={{ y: ["-10vh", "110vh"], x: [0, 18 * Math.sin(i)], rotate: [0, 180] }}
          transition={{ duration: 8 + Math.random() * 6, repeat: Infinity, ease: [0.22,0.87,0.3,1], delay: Math.random() * 6 }}
        />
      ))}
    </>
  );
}

function FogScene() {
  return (
    <>
      <CloudFog className="main-weather-icon" size={140} strokeWidth={1.2} />

      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="fog-layer"
          style={{ top: `${i * 18}%`, opacity: 0.22 + i * 0.06 }}
          animate={{ x: ["-18%", "18%", "-18%"], opacity: [0.15 + i * 0.02, 0.32 + i * 0.06, 0.15 + i * 0.02] }}
          transition={{ duration: 22 + i * 6, repeat: Infinity, ease: [0.22,0.87,0.3,1] }}
        />
      ))}
    </>
  );
}

function NightScene() {
  return (
    <>
      <motion.div className="moon" animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }}>
        <Moon size={120} strokeWidth={1.4} />
      </motion.div>
      {[...Array(48)].map((_, i) => (
        <motion.span
          key={i}
          className="star"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 80}%`, opacity: 0.15 + Math.random() * 0.6 }}
          animate={{ opacity: [0.12, 0.9, 0.12], scale: [1, 1.4, 1] }}
          transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, ease: [0.22,0.87,0.3,1], delay: Math.random() * 3 }}
        />
      ))}

      <motion.span
        className="shooting-star"
        animate={{ x: ["0vw", "80vw"], y: ["0vh", "50vh"], opacity: [0, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 7, ease: [0.22,0.87,0.3,1] }}
      />
    </>
  );
}
