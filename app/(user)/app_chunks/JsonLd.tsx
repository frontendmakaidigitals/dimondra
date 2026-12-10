import {
  KEY_PAGES,
  ORG,
  SITE_URL,
  absoluteUrl,
  pageByPath,
} from "@/config/seo";

/** Renders one JSON-LD block. `<` is escaped so data can never close the tag. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

/**
 * Site-wide graph: Organization + WebSite + the main navigation.
 * The navigation markup tells Google which pages are the site's key
 * sections, which is what it draws sitelinks from.
 */
export function SiteJsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: ORG.name,
        legalName: ORG.legalName,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(ORG.logo),
        },
        description: ORG.description,
        email: ORG.email,
        telephone: ORG.phone,
        areaServed: ORG.areaServed.map((c) => ({
          "@type": "Country",
          name: c,
        })),
        sameAs: ORG.sameAs,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: ORG.phone,
            email: ORG.email,
            areaServed: ORG.areaServed,
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: SITE_URL,
        name: ORG.name,
        description: ORG.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#main-navigation`,
        name: "Main navigation",
        itemListElement: KEY_PAGES.map((path, i) => ({
          "@type": "SiteNavigationElement",
          position: i + 1,
          name: pageByPath(path)?.name ?? path,
          url: absoluteUrl(path),
        })),
      },
    ],
  };

  return <JsonLd data={graph} />;
}
