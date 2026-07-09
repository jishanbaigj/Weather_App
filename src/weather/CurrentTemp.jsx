import GlassCard from "../common/GlassCard";

function CurrentTemp({ temperature = 28, feelsLike = 31 }) {
  return (
    <GlassCard className="p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Current Temperature</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-5xl font-thin text-slate-900">{temperature}°</p>
          <p className="text-sm text-slate-500">Feels like {feelsLike}°</p>
        </div>
        <div className="rounded-3xl bg-slate-950/5 px-4 py-3 text-sm text-slate-700">Sunny</div>
      </div>
    </GlassCard>
  );
}

export default CurrentTemp;
