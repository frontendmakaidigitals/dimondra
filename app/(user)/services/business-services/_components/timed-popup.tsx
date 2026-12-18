"use client";

import { useEffect, useState } from "react";

import PopForm from "../../../app_chunks/PopFrom";

const DELAY_MS = 5000;
const SEEN_KEY = "bs-popup-seen";

const services = [
  "Mainland Company Setup",
  "Free Zone Company Setup",
  "Offshore Company Setup",
  "Trade Licence Renewal",
  "Visas & PRO Services",
  "Corporate Bank Account",
  "Not sure yet, please advise",
].map((s) => ({ key: s, value: s }));

// Storage can be blocked by the browser; the popup should still work then.
const wasSeen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
};

/** True while the visitor is filling in a field or has another popup open. */
const isBusy = () =>
  document.activeElement?.matches("input, select, textarea") ||
  document.body.style.overflow === "hidden";

/** Opens the site's popup form once per browser tab, 5 seconds after load. */
const TimedPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (wasSeen()) return;

    let timer: ReturnType<typeof setTimeout>;
    const open = () => {
      if (isBusy()) {
        timer = setTimeout(open, DELAY_MS);

        return;
      }
      markSeen();
      setIsOpen(true);
    };

    timer = setTimeout(open, DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  return <PopForm isOpen={isOpen} services={services} setIsOpen={setIsOpen} />;
};

export default TimedPopup;
