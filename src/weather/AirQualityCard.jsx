import GlassCard from "../common/GlassCard";

function AirQualityCard() {
  return (
    <GlassCard className="p-5">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Air Quality Index</p>
      <div className="mt-4 rounded-3xl bg-slate-950/5 p-4">
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span>72</span>
          <span>Moderate</span>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-3/4 rounded-full bg-[#FFB74D]" />
        </div>
      </div>
    </GlassCard>
  );
}

export default AirQualityCard;
