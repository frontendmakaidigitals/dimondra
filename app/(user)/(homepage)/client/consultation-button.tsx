
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import PopForm from "../../app_chunks/PopFrom";

const ConsultationButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <PopForm isOpen={isOpen} setIsOpen={setIsOpen} />

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 1,
          ease: [0.19, 1, 0.22, 1],
          delay: 0.4,
        }}
      >
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="mt-6 rounded-xl border border-dimondra-gray/70 px-5 py-3 text-sm text-dimondra-white transition-all duration-200 hover:border-transparent hover:bg-dimondra-tealDark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dimondra-teal focus-visible:ring-offset-2"
        >
          Book a Free Consultation
        </button>
      </motion.div>
    </>
  );
};

export default ConsultationButton;
