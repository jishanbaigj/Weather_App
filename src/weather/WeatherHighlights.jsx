import WeatherMetricCard from "./WeatherStatCard";
import { formatTime } from "../utils/formatTime";

function WeatherHighlights({ weather, forecast }) {
  if (!weather) return null;

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <WeatherMetricCard icon="💧" title="Humidity" value={weather.main.humidity} unit="%" />
      <WeatherMetricCard icon="🌡" title="Feels Like" value={Math.round(weather.main.feels_like)} unit="°C" />
      <WeatherMetricCard icon="🌪" title="Pressure" value={weather.main.pressure} unit="hPa" />
      <WeatherMetricCard icon="🌬" title="Wind Speed" value={weather.wind.speed} unit="m/s" />
      <WeatherMetricCard icon="🧭" title="Wind Direction" value={weather.wind.deg} unit="°" />
      <WeatherMetricCard icon="👀" title="Visibility" value={(weather.visibility / 1000).toFixed(1)} unit="km" />
      <WeatherMetricCard icon="🌅" title="Sunrise" value={formatTime(weather.sys.sunrise)} />
      <WeatherMetricCard icon="🌇" title="Sunset" value={formatTime(weather.sys.sunset)} />
      <WeatherMetricCard icon="🌧" title="Rain" value={Math.round((forecast?.list?.[0]?.pop || 0) * 100)} unit="%" />
    </div>
  );
}

export default WeatherHighlights;
