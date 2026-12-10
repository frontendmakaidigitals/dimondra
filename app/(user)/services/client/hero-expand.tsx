"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Hero wrapper that collapses from 150vh to 85vh on load. */
const HeroExpand = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <motion.div
    initial={{ height: "150vh" }}
    animate={{ height: "85vh" }}
    transition={{ duration: 1.3, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
    className={className}
  >
    {children}
  </motion.div>
);

export default HeroExpand;
