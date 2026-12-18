import type { Metadata } from "next";

// The admin login must never appear in search results.
export const metadata: Metadata = {
  title: "Admin Login | Dimondra",
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
