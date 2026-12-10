
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CardRevealProps {
  children: ReactNode;
  className?: string;
}

const CardReveal = ({
  children,
  className = "",
}: CardRevealProps) => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = gridRef.current;

    if (!element) return;

    const ctx = gsap.context(() => {
      const cards = element.querySelectorAll(".card");

      cards.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          x: index % 2 === 0 ? -200 : 200,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={gridRef} className={className}>
      {children}
    </div>
  );
};

export default CardReveal;
