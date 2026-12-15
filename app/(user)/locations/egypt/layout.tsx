import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "HR & Business Services in Egypt | Dimondra",
  description:
    "Dimondra’s HR, staffing and business support services in Egypt, with tailored solutions that help organisations improve performance and efficiency.",
  path: "/locations/egypt",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
