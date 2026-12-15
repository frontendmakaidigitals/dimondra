import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "Facility Management Services in UAE | Dimondra",
  description:
    "Ensure safe, efficient, and sustainable workspaces with Dimondra’s comprehensive Facility Management services tailored to your business needs.",
  path: "/services/business-services/facility-management",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
