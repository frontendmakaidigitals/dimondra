
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ListRevealProps {
  children: ReactNode;
  className?: string;
}

const ListReveal = ({
  children,
  className = "",
}: ListRevealProps) => {
  const ulRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const element = ulRef.current;

    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.from(element.querySelectorAll("li"), {
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 20,
        stagger: 0.15,
        duration: 0.4,
        ease: "power2.out",
      });
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <ul ref={ulRef} className={className}>
      {children}
    </ul>
  );
};

export default ListReveal;
