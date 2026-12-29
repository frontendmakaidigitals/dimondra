/**
 * Schema (JSON-LD) pasted in the dashboard. The site already creates article,
 * FAQ and breadcrumb schema for every post; anything pasted here replaces the
 * automatic schema of the same type.
 */
export type CustomSchema = {
  nodes: Record<string, unknown>[];
  types: string[];
  error?: string;
};

// These are always made by the website, so a pasted copy would be a duplicate.
const SITE_TYPES = ["BreadcrumbList", "Organization", "WebSite"];

const typesOf = (node: any): string[] =>
  [node?.["@type"]].flat().filter((t) => typeof t === "string" && t);

export function parseCustomSchema(input: unknown): CustomSchema {
  const fail = (error: string): CustomSchema => ({
    nodes: [],
    types: [],
    error,
  });
  const text = typeof input === "string" ? input.trim() : "";

  if (!text) return { nodes: [], types: [] };

  // Accept the code with or without its <script> tags.
  const scripts = Array.from(
    text.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi),
  );
  const blocks = scripts.length ? scripts.map((m) => m[1]) : [text];
  const nodes: Record<string, unknown>[] = [];

  for (const block of blocks) {
    let data: any;

    try {
      data = JSON.parse(block);
    } catch {
      return fail(
        "The schema code is not valid. Check that all of it was copied, including the first { and the last }.",
      );
    }
    for (const item of [data].flat()) {
      const list = Array.isArray(item?.["@graph"]) ? item["@graph"] : [item];

      for (const node of list) {
        if (!node || typeof node !== "object" || !typesOf(node).length)
          return fail(
            'Every schema item needs an "@type", such as "VideoObject".',
          );
        nodes.push({ "@context": "https://schema.org", ...node });
      }
    }
  }
  if (/dimondra\.com\/blog\//i.test(text))
    return fail(
      "A link in the schema uses /blog/. On this website it must be /blogs/.",
    );

  const own = nodes.filter(
    (n) => !typesOf(n).some((t) => SITE_TYPES.includes(t)),
  );

  return { nodes: own, types: Array.from(new Set(own.flatMap(typesOf))) };
}
