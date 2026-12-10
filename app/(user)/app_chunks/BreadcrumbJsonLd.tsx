"use client";

import { usePathname } from "next/navigation";

import { JsonLd } from "./JsonLd";

import { PAGES, absoluteUrl, pageByPath } from "@/config/seo";

const titleCase = (s: string) =>
  decodeURIComponent(s)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * BreadcrumbList for the current page, rendered on the server too
 * (usePathname works during SSR), so crawlers see it in the HTML.
 * Only real pages become crumbs; folder segments like /Services that
 * have no page of their own are skipped.
 */
export default function BreadcrumbJsonLd() {
  const pathname = usePathname() || "/";

  if (pathname === "/") return null;

  const isKnown = (p: string) =>
    PAGES.some((page) => page.path === p) ||
    (p.startsWith("/blogs/") && p.split("/").length === 3);

  if (!isKnown(pathname)) return null;

  const crumbs: { name: string; path: string }[] = [
    { name: "Home", path: "/" },
  ];
  const segments = pathname.split("/").filter(Boolean);

  for (let i = 1; i <= segments.length; i++) {
    const path = "/" + segments.slice(0, i).join("/");
    const page = pageByPath(path);

    if (page) crumbs.push({ name: page.name, path });
    else if (i === segments.length) {
      crumbs.push({ name: titleCase(segments[i - 1]), path });
    }
  }

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: absoluteUrl(c.path),
        })),
      }}
    />
  );
}
