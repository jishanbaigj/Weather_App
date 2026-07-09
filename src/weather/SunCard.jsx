import GlassCard from "../common/GlassCard";

function SunCard() {
  return (
    <GlassCard className="p-5">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Sunrise / Sunset</p>
      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between text-slate-700">
          <span>Sunrise</span>
          <span>6:32 AM</span>
        </div>
        <div className="flex items-center justify-between text-slate-700">
          <span>Sunset</span>
          <span>6:05 PM</span>
        </div>
      </div>
    </GlassCard>
  );
}

export default SunCard;
