"use client";

import { useState, type ReactNode } from "react";
import PopForm from "../../app_chunks/PopFrom";

interface ConsultationButtonProps {
  children: ReactNode;
  className?: string;
}

/**
 * Small client island: a button that opens the consultation pop-up form.
 * Lets service pages stay server components.
 */
const ConsultationButton = ({
  children,
  className,
}: ConsultationButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <PopForm isOpen={isOpen} setIsOpen={setIsOpen} />
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className}
      >
        {children}
      </button>
    </>
  );
};

export default ConsultationButton;
