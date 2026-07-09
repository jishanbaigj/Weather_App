import { motion } from "framer-motion";

function Snow() {
  return (
    <>
      {[...Array(80)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white"
          initial={{
            y: -20,
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
          }}
          animate={{
            y: (typeof window !== "undefined" ? window.innerHeight : 800) + 50,
          }}
          transition={{
            duration: 8 + Math.random() * 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ❄
        </motion.div>
      ))}
    </>
  );
}

export default Snow;
