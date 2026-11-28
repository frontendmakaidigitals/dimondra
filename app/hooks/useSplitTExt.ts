
"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import SplitText from "gsap/SplitText";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

type SplitType =
  | "words"
  | "chars"
  | "lines"
  | "words, chars"
  | "words, lines"
  | "chars, lines";

type SplitTextOptions = {
  selector?: string;
  element?: RefObject<HTMLElement | null>;
  duration?: number;
  y?: number;
  alpha?: number;
  stagger?: number;
  trigger?: string | Element;
  start?: string;
  end?: string;
  once?: boolean;
  linesClass?: string;
  type?: SplitType;
  delay?: number;
};

export function useSplitText({
  selector = ".split",
  element,
  duration = 1,
  y = 100,
  alpha = 0,
  stagger = 0.05,
  trigger,
  start = "top 80%",
  end = "bottom top",
  once = true,
  type = "words, chars",
  linesClass = "line-wrapper++",
  delay = 0,
}: SplitTextOptions = {}) {
  useEffect(() => {
    const target = element?.current ?? selector;

    if (!target || (typeof target !== "string" && !target.isConnected)) {
      return;
    }

    const split = new SplitText(target, {
      type,
      linesClass,
    });

    let targets: Element[] = [];

    if (type === "chars") {
      targets = split.chars ?? [];
    } else if (type === "words") {
      targets = split.words ?? [];
    } else if (type === "lines") {
      targets = split.lines ?? [];
    } else if (type === "words, chars") {
      targets = [...(split.words ?? []), ...(split.chars ?? [])];
    } else if (type === "words, lines") {
      targets = split.words ?? [];
    } else if (type === "chars, lines") {
      targets = split.chars ?? [];
    }

    const animation = gsap.from(targets, {
      duration,
      y,
      autoAlpha: alpha,
      stagger,
      ease: "power3.out",
      delay,
      scrollTrigger: trigger
        ? {
            trigger,
            start,
            end,
            once,
          }
        : undefined,
    });

    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
      split.revert();
    };
  }, [
    selector,
    element,
    duration,
    y,
    alpha,
    stagger,
    trigger,
    start,
    end,
    once,
    type,
    linesClass,
    delay,
  ]);
}
