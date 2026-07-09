function Sidebar() {
  return (
    <aside className="hidden w-72 rounded-[28px] border border-white/35 bg-white/20 p-5 text-white shadow-xl shadow-sky-950/10 backdrop-blur-xl xl:block">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Admin Panel</p>
      <div className="mt-4 space-y-2 text-sm font-medium">
        <button className="w-full rounded-[20px] bg-white/22 px-4 py-3 text-left">Dashboard</button>
        <button className="w-full rounded-[20px] px-4 py-3 text-left text-white/68">Forecast</button>
        <button className="w-full rounded-[20px] px-4 py-3 text-left text-white/68">Map</button>
      </div>
    </aside>
  );
}

export default Sidebar;
