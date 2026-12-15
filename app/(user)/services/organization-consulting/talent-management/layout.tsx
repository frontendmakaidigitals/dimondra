import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "Talent Management & Succession Planning | Dimondra",
  description:
    "Unlock the full potential of your workforce with Dimondra’s Talent Management solutions, covering succession planning, career growth, and retention.",
  path: "/services/organization-consulting/talent-management",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
