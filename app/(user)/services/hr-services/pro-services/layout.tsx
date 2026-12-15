import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "PRO & Government Services in Dubai & UAE | Dimondra",
  description:
    "Simplify your visa, licensing, and government processes with Dimondra’s trusted PRO & Government Services for businesses in the UAE.",
  path: "/services/hr-services/pro-services",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
