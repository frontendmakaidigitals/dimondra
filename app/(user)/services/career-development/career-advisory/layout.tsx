import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "Career Advisory & Professional Development | Dimondra",
  description:
    "Get expert Career Advisory services with Dimondra—personalized guidance, CV support, and interview coaching to help you reach your goals.",
  path: "/services/career-development/career-advisory",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
