"use client";

import { useMemo, type ReactNode } from "react";
import { motion } from "motion/react";

/** Card that drops in on mount and tilts slightly on hover. */
const TiltCard = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const rotate = useMemo(() => (Math.random() - 0.5) * 10, []);

  return (
    <motion.div
      initial={{ y: -200 }}
      animate={{ y: 0, transition: { duration: 0.8 } }}
      whileHover={{
        rotate,
        scale: 1.05,
        transition: { duration: 0.3, ease: "backOut" },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default TiltCard;
