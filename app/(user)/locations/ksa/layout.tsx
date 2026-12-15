import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "HR & Business Services in Saudi Arabia | Dimondra",
  description:
    "Dimondra delivers expert HR, staffing and business consulting services in Saudi Arabia, with solutions designed for sustainable growth.",
  path: "/locations/ksa",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
