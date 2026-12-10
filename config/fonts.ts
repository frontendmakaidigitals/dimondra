import {
  Fira_Code as FontMono,
  Inter as FontSans,
  Grand_Hotel,
  Rubik,
  Quicksand,
} from "next/font/google";
import localFont from "next/font/local";

export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const grandHotel = Grand_Hotel({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-grand-hotel",
});
export const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-rubik",
});
// Self-hosted: Google Fonts now serves DM Sans from extensionless URLs,
// which crashes the next/font/google loader in Next 15.5 at build time.
export const dmSans = localFont({
  src: "../public/fonts/dm-sans-latin.woff2",
  weight: "300 800",
  display: "swap",
  variable: "--font-dm-sans",
});
export const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-quicksand",
});
