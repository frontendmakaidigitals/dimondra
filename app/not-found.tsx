import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, Phone } from "lucide-react";

import { Providers } from "./providers";
import { AuthContextProvider } from "./context/AuthContext";
import Header from "./(user)/Header/Header";
import Footer from "./(user)/Footer/Footer";

import { KEY_PAGES, ORG, pageByPath } from "@/config/seo";

// Next.js serves this with a 404 status and a noindex robots tag.
export const metadata: Metadata = {
  title: "Page Not Found | Dimondra",
  description:
    "The page you are looking for doesn't exist or has moved. Find Dimondra's HR, staffing and business support services from here.",
};

const popular = KEY_PAGES.filter((p) => p !== "/contact").slice(0, 6);

export default function NotFound() {
  return (
    <Providers themeProps={{ attribute: "class", defaultTheme: "light" }}>
      <AuthContextProvider>
        <Header />
        <main className="relative overflow-hidden bg-gradient-to-b from-[#f2fbfb] to-white px-6 pb-24 pt-36 md:pt-44">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-dimondra-teal/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="font-dmSans text-sm font-semibold uppercase tracking-[0.25em] text-dimondra-tealDark">
              Error 404
            </p>
            <h1 className="mt-4 font-dmSans text-[clamp(4.5rem,14vw,9rem)] font-bold leading-none text-dimondra-tealDark">
              404
            </h1>
            <h2 className="mt-4 font-dmSans text-2xl font-semibold text-dimondra-black md:text-3xl">
              This page couldn&rsquo;t be found
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-dmSans text-base text-dimondra-dark md:text-lg">
              The link may be out of date or the page may have moved. Head back
              home, or jump straight to one of our most visited pages below.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-dimondra-tealDark px-6 py-3 font-dmSans font-medium text-white transition hover:bg-dimondra-teal"
                href="/"
              >
                <Home className="h-4 w-4" /> Back to Home
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-dimondra-tealDark px-6 py-3 font-dmSans font-medium text-dimondra-tealDark transition hover:bg-dimondra-tealDark hover:text-white"
                href="/contact"
              >
                Contact Us
              </Link>
            </div>

            <nav aria-label="Popular pages" className="mt-14">
              <p className="font-dmSans text-sm font-semibold uppercase tracking-wider text-dimondra-dark">
                Popular pages
              </p>
              <ul className="mt-5 grid gap-3 text-left sm:grid-cols-2">
                {popular.map((path) => (
                  <li key={path}>
                    <Link
                      className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 font-dmSans text-dimondra-black shadow-sm transition hover:border-dimondra-teal hover:shadow-md"
                      href={path}
                    >
                      {pageByPath(path)?.name ?? path}
                      <ArrowRight className="h-4 w-4 text-dimondra-tealDark transition group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="mt-10 font-dmSans text-sm text-dimondra-dark">
              Need help finding something? Call us on{" "}
              <a
                className="inline-flex items-center gap-1 font-semibold text-dimondra-tealDark hover:underline"
                href={`tel:${ORG.phone}`}
              >
                <Phone className="h-3.5 w-3.5" /> +971 56 278 7553
              </a>
            </p>
          </div>
        </main>
        <Footer />
      </AuthContextProvider>
    </Providers>
  );
}
