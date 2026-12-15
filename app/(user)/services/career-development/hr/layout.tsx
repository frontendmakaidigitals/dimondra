import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "HRCI HR Certifications: aPHRi, PHRi, SPHRi & GPHR | Dimondra",
  description:
    "Prepare for HRCI's aPHRi, PHRi, SPHRi and GPHR certifications with Dimondra in Dubai: exam guidance, study support and career advice for HR professionals.",
  path: "/services/career-development/hr",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
