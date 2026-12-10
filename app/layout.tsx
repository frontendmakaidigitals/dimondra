import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";
import { fontSans, grandHotel, rubik, dmSans, quicksand } from "@/config/fonts";
import { ToastProvider } from "@heroui/toast";

import { SITE_URL } from "@/config/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Dimondra | HR, Business, and Digital Solutions in UAE",
  description:
    "Dimondra offers end-to-end HR, business management, digital services, and staffing solutions to help organizations in the UAE grow efficiently and sustainably.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head>
        {/* Without JS, motion's entrance animations never run, so elements stay at
            their initial inline style (invisible / offset). Show them instead.
            Prefix selectors only match animation start states, not elements that
            are meant to stay hidden (e.g. form controls whose style starts with
            position:absolute). */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<style>
[style="opacity:0"],
[style^="opacity:0;"],
[style^="transform:scale(0)"] {
  opacity: 1 !important;
  transform: none !important;
}
[style^="height:0px;opacity:0"] {
  height: auto !important;
  opacity: 1 !important;
}
</style>`,
          }}
        />
      </head>
      <body
        className={clsx(
          "min-h-screen text-foreground bg-background font-sans antialiased",
          fontSans.variable,
          grandHotel.variable,
          rubik.variable,
          dmSans.variable,
          quicksand.variable,
        )}
      >
        <ToastProvider placement="top-right" />
        {children}
      </body>
    </html>
  );
}
