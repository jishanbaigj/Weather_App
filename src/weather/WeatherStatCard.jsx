import { memo } from "react";
import { motion } from "framer-motion";
import GlassCard from "../common/GlassCard";

function WeatherMetricCard({ icon, title, value, unit }) {
  return (
    <motion.div whileHover={{ scale: 1.03, y: -5 }} transition={{ duration: 0.2 }}>
      <GlassCard className="p-6">
        <div className="flex flex-col gap-4">
          <div className="text-3xl">{icon}</div>
          <h3 className="text-sm text-white/70">{title}</h3>
          <h2 className="text-3xl font-semibold text-white">
            {value}
            {unit ? <span className="ml-1 text-lg">{unit}</span> : null}
          </h2>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default memo(WeatherMetricCard);
