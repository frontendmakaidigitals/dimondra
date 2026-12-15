import type { Metadata } from "next";

import { ORG } from "@/config/seo";

/** Default image for social sharing (1200x630). */
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Dimondra: HR, Staffing & Business Support",
};

type PageMetadataInput = {
  /** Shown in Google results; keep it under 60 characters. */
  title: string;
  /** Shown in Google results; keep it between 70 and 160 characters. */
  description: string;
  /** The page's own path, used for the canonical URL and og:url. */
  path: string;
  /** Optional page-specific sharing image. */
  image?: string;
  type?: "website" | "article";
  /** Keep a page out of search results (test or utility pages). */
  noIndex?: boolean;
};

/**
 * Full metadata for one page: title, description, canonical URL, and the
 * Open Graph and Twitter card tags, so every page shares with a proper
 * title, description and image.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const images = image ? [{ url: image }] : [DEFAULT_OG_IMAGE];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: ORG.name,
      type,
      locale: "en_AE",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
