import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "HR & Business Solutions in UAE | Dimondra",
  description:
    "Dimondra offers HR, staffing and business management services across the UAE, helping businesses thrive with expert people and process solutions.",
  path: "/locations/uae",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
