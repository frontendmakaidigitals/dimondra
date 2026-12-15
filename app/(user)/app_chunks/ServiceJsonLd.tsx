"use client";

import { usePathname } from "next/navigation";

import { JsonLd } from "./JsonLd";

import { ORG, SITE_URL, absoluteUrl, pageByPath } from "@/config/seo";

const COUNTRY: Record<string, string> = {
  "/locations/uae": "United Arab Emirates",
  "/locations/ksa": "Saudi Arabia",
  "/locations/india": "India",
  "/locations/egypt": "Egypt",
};

const ALL_COUNTRIES = Object.values(COUNTRY);

/**
 * Service schema for service and location pages, rendered on the server too
 * (usePathname works during SSR), so search engines see what each page offers.
 */
export default function ServiceJsonLd() {
  const pathname = usePathname() || "/";
  const page = pageByPath(pathname);

  if (!page) return null;
  const isService = pathname.startsWith("/services/");
  const country = COUNTRY[pathname];

  if (!isService && !country) return null;

  const areas = country ? [country] : ALL_COUNTRIES;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: country ? `HR & Business Services in ${country}` : page.name,
        serviceType: country ? "HR and business support" : page.name,
        url: absoluteUrl(pathname),
        provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: ORG.name },
        areaServed: areas.map((name) => ({ "@type": "Country", name })),
      }}
    />
  );
}
