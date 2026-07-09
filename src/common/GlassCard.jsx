function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`
      rounded-3xl
      border
      border-white/40
      bg-white/40
      shadow-xl
      backdrop-blur-2xl
      transition-all
      duration-500
      dark:border-white/20
      dark:bg-white/10
      ${className}
    `}
    >
      {children}
    </div>
  );
}

export default GlassCard;