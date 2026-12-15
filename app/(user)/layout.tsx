import { Metadata } from "next";
import { Providers } from "../providers";
import { siteConfig } from "@/config/site";
import { DEFAULT_OG_IMAGE } from "@/config/metadata";
import Header from "../(user)/Header/Header";
import Backtotop from "../(user)/app_chunks/Backtotop";
import Footer from "../(user)/Footer/Footer";
import { AuthContextProvider } from "../context/AuthContext";
import FloatingSocialMediaIcons from "../(user)/app_chunks/FloatingSocialMediaIcons";
import FloatingWhatsappIcon from "./app_chunks/FloatingWhatsappIcon";
import FloatingPhoneIcon from "./app_chunks/FloatingPhoneIcon";
import { SiteJsonLd } from "./app_chunks/JsonLd";
import BreadcrumbJsonLd from "./app_chunks/BreadcrumbJsonLd";
import ServiceJsonLd from "./app_chunks/ServiceJsonLd";
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: "%s",
  },
  description: siteConfig.description,
  openGraph: {
    siteName: "Dimondra",
    type: "website",
    locale: "en_AE",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE.url],
  },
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
      <ServiceJsonLd />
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
