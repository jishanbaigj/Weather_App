import GlassCard from "../common/GlassCard";
import WeatherMetricCard from "../weather/WeatherStatCard";

const mock = {
  temp: 28,
  city: "Calicut, Kerala",
  description: "Pretty Sunny",
  metrics: [
    { icon: "💧", title: "Humidity", value: 62, unit: "%" },
    { icon: "🌬", title: "Wind", value: 12, unit: "km/h" },
    { icon: "🌅", title: "Sunrise", value: "6:32 AM" },
    { icon: "🌇", title: "Sunset", value: "6:05 PM" },
  ],
};

function Home() {
  return (
    <div className="min-h-screen p-6 sm:p-8">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Weather App</h1>
        <div className="rounded-full bg-white/80 p-2 shadow-sm">🙂</div>
      </header>

      <main className="space-y-6 max-w-xl mx-auto">
        <GlassCard className="p-6 text-center">
          <div className="text-6xl font-thin">{mock.temp}°</div>
          <div className="mt-2 text-lg font-semibold">{mock.city}</div>
          <div className="mt-1 text-sm text-gray-600">{mock.description}</div>
        </GlassCard>

        <div className="grid grid-cols-2 gap-4">
          {mock.metrics.map((m) => (
            <WeatherMetricCard key={m.title} icon={m.icon} title={m.title} value={m.value} unit={m.unit} />
          ))}
        </div>

        <GlassCard className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-500">Hourly Forecast</h3>
              <p className="mt-2 text-sm text-gray-700">Now · 12 PM · 2 PM · 4 PM</p>
            </div>
            <div className="text-3xl">☀️</div>
          </div>
        </GlassCard>
      </main>
    </div>
  );
}

export default Home;