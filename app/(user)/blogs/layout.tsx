import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
// This is the layout for the contact page
export const metadata: Metadata = pageMetadata({
  title: "Dimondra Blog: HR, Business & Technology Insights",
  description:
    "Stay updated with Dimondra’s Blog, featuring expert insights, tips, and industry trends on HR, business management, digital transformation, and more.",
  path: "/blogs",
});

import { ReactNode } from "react";

interface ContactLayoutProps {
  children: ReactNode;
}

export default function ContactLayout({ children }: ContactLayoutProps) {
  return <>{children}</>;
}
