
"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import PopForm from "../../app_chunks/PopFrom";

const ConsultationTrigger = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <PopForm isOpen={isOpen} setIsOpen={setIsOpen} />

      <motion.button
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.1,
          ease: [0.86, 0, 0.07, 1],
          delay: 1.2,
        }}
        onClick={() => setIsOpen(true)}
        className="group relative mt-4 inline-flex h-10 text-sm items-center justify-center overflow-hidden bg-dimondra-teal border rounded-md font-medium"
      >
        <div className="inline-flex h-10 translate-y-0 items-center justify-center px-4 bg-gradient-to-r text-slate-50 transition duration-500 group-hover:-translate-y-[150%]">
          Book a free consultation
        </div>

        <div className="absolute inline-flex h-10 w-full translate-y-[100%] items-center justify-center text-neutral-50 transition duration-500 group-hover:translate-y-0">
          <span className="absolute h-full w-full translate-y-full skew-y-11 scale-y-0 bg-dimondra-tealDark transition duration-500 group-hover:translate-y-0 group-hover:scale-150" />
          <span className="z-10">
            Book a free consultation
          </span>
        </div>
      </motion.button>
    </>
  );
};

export default ConsultationTrigger;
