
"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface ServiceRevealProps {
  children: ReactNode;
  direction?: number;
  delay?: number;
  className?: string;
}

const ServiceReveal = ({
  children,
  direction = 0,
  delay = 0,
  className = "",
}: ServiceRevealProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: direction,
        y: direction === 0 ? 100 : 0,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 1,
        delay,
        ease: [0.19, 1, 0.22, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ServiceReveal;
