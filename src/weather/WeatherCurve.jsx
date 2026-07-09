import GlassCard from "../common/GlassCard";

function WeatherCurve() {
  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Temperature curve</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900">Next 24 Hours</h2>
        </div>
      </div>
      <div className="mt-6 h-48 rounded-3xl bg-slate-950/5" />
    </GlassCard>
  );
}

export default WeatherCurve;
