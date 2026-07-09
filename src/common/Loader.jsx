function Loader() {
  return (
    <div className="py-10">
      <div className="animate-pulse space-y-4 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
        <div className="h-6 w-32 rounded-full bg-white/20" />
        <div className="h-48 rounded-3xl bg-white/20" />
        <div className="h-6 w-48 rounded-full bg-white/20" />
        <div className="h-6 w-40 rounded-full bg-white/20" />
      </div>
    </div>
  );
}

export default Loader;