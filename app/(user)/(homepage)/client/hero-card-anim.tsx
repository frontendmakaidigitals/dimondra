
"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface HeroCardAnimationProps {
  children: ReactNode;
  index: number;
}

const HeroCardAnimation = ({
  children,
  index,
}: HeroCardAnimationProps) => {
  return (
    <motion.div
      initial={{ y: 200 }}
      whileInView={{
        y: 0,
        rotate: ["5deg", "0deg"],
        transition: {
          ease: [0.165, 0.84, 0.44, 1],
          duration: 0.5,
          delay: index * 0.055,
        },
      }}
      whileHover={{
        x: [0, -5, 5, -5, 5, 0],
        y: [0, -2, 2, -2, 2, 0],
        transition: {
          duration: 0.6,
          ease: [0.19, 1, 0.22, 1],
        },
      }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
};

export default HeroCardAnimation;
