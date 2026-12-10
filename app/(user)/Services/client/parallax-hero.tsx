"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ParallaxHeroProps {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  children: ReactNode;
}

/** Hero section whose background image drifts with scroll. */
const ParallaxHero = ({
  src,
  alt = "",
  className,
  imgClassName,
  children,
}: ParallaxHeroProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [sectionTop, setSectionTop] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [sectionTop, sectionTop + 400], [0, 100]);

  useEffect(() => {
    setSectionTop(sectionRef.current?.offsetTop || 0);
  }, []);

  return (
    <section ref={sectionRef} className={className}>
      <motion.img style={{ y }} src={src} alt={alt} className={imgClassName} />
      {children}
    </section>
  );
};

export default ParallaxHero;
