
"use client";

import {
  useRef,
  type ReactNode,
  type ElementType,
} from "react";

import { useSplitText } from "@/app/hooks/useSplitTExt";

type SplitType =
  | "chars, lines"
  | "words"
  | "chars"
  | "lines"
  | "words, chars"
  | "words, lines";

interface SplitTextProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  type?: SplitType;
  delay?: number;
  trigger?: string | Element;
}

const SplitText = ({
  children,
  as: Tag = "p",
  className = "",
  type = "chars, lines",
  delay = 0,
  trigger,
}: SplitTextProps) => {
  const elementRef = useRef<HTMLElement | null>(null);

  useSplitText({
    element: elementRef,
    duration: 0.8,
    y: 80,
    alpha: 0,
    stagger: 0.01,
    delay,
    type,
    trigger,
    linesClass: "line-wrapper++",
  });

  return (
    <Tag ref={elementRef} className={className}>
      {children}
    </Tag>
  );
};

export default SplitText;
