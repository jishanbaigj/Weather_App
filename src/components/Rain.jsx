function Rain() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {[...Array(120)].map((_, i) => (
        <span
          key={i}
          className="absolute h-6 w-px animate-pulse bg-white/40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

export default Rain;
