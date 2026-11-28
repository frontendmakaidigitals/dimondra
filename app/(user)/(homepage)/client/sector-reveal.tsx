"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

interface SectorCardRevealProps {
  children: ReactNode;
  index: number;
}

const SectorCardReveal = ({
  children,
  index,
}: SectorCardRevealProps) => {
  return (
    <motion.div
      initial={{
        scale: 0.95,
        opacity: 0,
      }}
      whileInView={{
        scale: 1,
        opacity: 1,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.06,
        ease: [0.25, 0.8, 0.25, 1],
      }}
      whileHover={{
        y: -8,
        borderColor: "#14b8a6",
      }}
      className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-lg backdrop-blur-md transition-shadow duration-300 hover:shadow-xl"
    >
      {children}
    </motion.div>
  );
};

export default SectorCardReveal;