
"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import PopForm from "../../app_chunks/PopFrom";

interface ConsultationContextType {
  openConsultation: () => void;
}

const ConsultationContext =
  createContext<ConsultationContextType | null>(null);

export function ServiceConsultation({
  children,
}: {
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ConsultationContext.Provider
      value={{ openConsultation: () => setIsOpen(true) }}
    >
      {children}

      <PopForm isOpen={isOpen} setIsOpen={setIsOpen} />
    </ConsultationContext.Provider>
  );
}

export function ServiceCTA() {
  const context = useContext(ConsultationContext);

  if (!context) {
    throw new Error(
      "ServiceCTA must be used inside ServiceConsultation"
    );
  }

  return (
    <button
      type="button"
      onClick={context.openConsultation}
      className="group relative mt-3 w-fit cursor-pointer overflow-hidden rounded-full border border-slate-300 bg-white text-center text-sm font-medium text-black shadow-sm"
    >
      <span className="inline-block px-6 py-2 transition-all duration-300 group-hover:-translate-y-10 group-hover:opacity-0">
        Learn more
      </span>

      <span className="absolute inset-0 flex translate-y-10 items-center justify-center rounded-full bg-dimondra-teal text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:rounded-none group-hover:opacity-100">
        Learn more
      </span>
    </button>
  );
}
