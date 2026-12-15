import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// Shared layout for the HR certification pages
export const metadata: Metadata = pageMetadata({
  title: "Contact Dimondra | Get in Touch for Business Solutions",
  description:
    "Reach out to Dimondra for HR, staffing, and business services. Our team is ready to help you find the right solutions for your organization in the UAE.",
  path: "/contact",
});

import { ReactNode } from "react";

interface HrLayoutProps {
  children: ReactNode;
}

export default function HrLayout({ children }: HrLayoutProps) {
  return <>{children}</>;
}
