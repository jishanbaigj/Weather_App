import { memo } from "react";
import { motion } from "framer-motion";

function FloatingClouds() {
  return (
    <>
      <motion.div
        className="absolute top-20 left-0 text-8xl opacity-20"
        animate={{ x: ["-20%", "120%"] }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        ☁️
      </motion.div>

      <motion.div
        className="absolute top-60 left-0 text-7xl opacity-10"
        animate={{ x: ["-30%", "120%"] }}
        transition={{
          duration: 65,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        ☁️
      </motion.div>
    </>
  );
}

export default memo(FloatingClouds);