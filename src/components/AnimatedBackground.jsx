import Rain from "./Rain";
import Snow from "./Snow";

function AnimatedBackground({ condition, children }) {
  const showRain = condition === "Rain" || condition === "Drizzle" || condition === "Thunderstorm";
  const showSnow = condition === "Snow";
  const showClouds = condition === "Clouds" || condition === "Mist" || condition === "Fog" || condition === "Haze";
  const showSun = condition === "Clear";

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-300 via-blue-200 to-white animate-gradient">
      {showRain && <Rain />}
      {showSnow && <Snow />}
      {showClouds && (
        <div className="pointer-events-none">
          <div className="cloud-layer cloudOne">☁️</div>
          <div className="cloud-layer cloudTwo">☁️</div>
        </div>
      )}
      {showSun && (
        <div className="pointer-events-none absolute top-8 right-8 text-7xl opacity-80 animate-pulse-slow">☀️</div>
      )}
      {children}
    </div>
  );
}

export default AnimatedBackground;