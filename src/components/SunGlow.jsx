import { memo } from "react";

function SunGlow() {
  return (
    <div
      className="
      absolute
      top-10
      right-10
      h-72
      w-72
      rounded-full
      bg-yellow-300/20
      blur-3xl
      animate-pulse
      "
    />
  );
}

export default memo(SunGlow);