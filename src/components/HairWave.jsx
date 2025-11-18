// src/components/HairWave.jsx
import { motion } from "framer-motion";
import React from "react";

const strands = Array.from({ length: 8 });

export default function HairWave({ height = 120 }) {
  return (
    <div className="relative overflow-hidden">
      <svg
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
        className="absolute inset-0 w-full"
      >
        {strands.map((_, i) => {
          const y = (i * height) / strands.length;
          return (
            <motion.path
              key={i}
              d={`M0 ${y} C 25 ${height / 3}, 75 ${(2 * height) / 3}, 100 ${y}`}
              stroke="#ffffff0d"
              strokeWidth="2"
              fill="none"
              animate={{ x: ["-5%", "5%"] }}
              transition={{
                duration: 2.5 + i * 0.3,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: i * 0.15
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
