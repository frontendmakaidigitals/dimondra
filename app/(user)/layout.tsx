import { Metadata, Viewport } from "next";
import { Providers } from "../providers";
import { siteConfig } from "@/config/site";
import Header from "../(user)/Header/Header";
import Backtotop from "../(user)/app_chunks/Backtotop";
import Footer from "../(user)/Footer/Footer";
import { AuthContextProvider } from "../context/AuthContext";
import FloatingSocialMediaIcons from "../(user)/app_chunks/FloatingSocialMediaIcons";
import FloatingWhatsappIcon from "./app_chunks/FloatingWhatsappIcon";
import FloatingPhoneIcon from "./app_chunks/FloatingPhoneIcon";
import { SiteJsonLd } from "./app_chunks/JsonLd";
import BreadcrumbJsonLd from "./app_chunks/BreadcrumbJsonLd";
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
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
    <Providers themeProps={{ attribute: "class", defaultTheme: "light" }}>
      <SiteJsonLd />
      <BreadcrumbJsonLd />
      <AuthContextProvider>
        <Header />
        <FloatingSocialMediaIcons />
        <FloatingWhatsappIcon />
        <FloatingPhoneIcon />
        <Backtotop />
        {children}
        <Footer />
      </AuthContextProvider>
    </Providers>
  );
}
