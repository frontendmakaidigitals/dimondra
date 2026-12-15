import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "Business Management Consulting & Solutions | Dimondra",
  description:
    "Strengthen your business operations with Dimondra’s Business Management services, strategic planning, process optimization, and advisory.",
  path: "/services/organization-consulting/business-management",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
