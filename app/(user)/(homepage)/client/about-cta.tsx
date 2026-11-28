
"use client";

import { useState } from "react";
import PopForm from "../../app_chunks/PopFrom";

const AboutCTA = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <PopForm isOpen={isOpen} setIsOpen={setIsOpen} />

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-7 rounded-xl bg-dimondra-black px-4 py-[0.6rem] font-quicksand text-sm font-semibold text-dimondra-white transition-colors duration-200 hover:bg-dimondra-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dimondra-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-800"
      >
        Partner With Us
      </button>
    </>
  );
};

export default AboutCTA;
