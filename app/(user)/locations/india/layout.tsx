import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "HR & Business Solutions in India | Dimondra",
  description:
    "Dimondra provides HR, staffing, business management and digital solutions for companies in India, helping businesses grow with expert support.",
  path: "/locations/india",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
