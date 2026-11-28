"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface NumberRevealProps {
  number: string;
  index: number;
}

const NumberReveal = ({ number, index }: NumberRevealProps) => {
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = numberRef.current;

    if (!element) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        {
          scale: 0,
          opacity: 0,
          y: 50,
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          delay: index * 0.13,
          duration: 0.75,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, element);

    return () => context.revert();
  }, [index]);

  return (
    <span
      ref={numberRef}
      className="relative z-10 font-rubik text-4xl font-[500] text-dimondra-white/70 lg:text-6xl"
    >
      {number}
    </span>
  );
};

export default NumberReveal;