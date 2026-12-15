import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "Call Center & Customer Support Solutions | Dimondra",
  description:
    "Enhance customer service with Dimondra’s Call Center Support, offering professional inbound, outbound, and multilingual solutions across the UAE.",
  path: "/services/business-services/call-center",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
