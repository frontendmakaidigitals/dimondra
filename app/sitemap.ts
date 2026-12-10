import type { MetadataRoute } from "next";
import { collection, getDocs } from "firebase/firestore";

import { db } from "@/config/firebase";
import { PAGES, absoluteUrl, blogSlug } from "@/config/seo";

// Re-generate hourly so new blog posts show up without a redeploy.
export const revalidate = 3600;

async function getBlogEntries(): Promise<MetadataRoute.Sitemap> {
  try {
    const snapshot = await getDocs(collection(db, "blogs"));

    return snapshot.docs
      .map((doc) => doc.data() as Record<string, any>)
      .filter((b) => typeof b.title === "string" && b.title.trim())
      .map((b) => {
        const date = (b.updatedAt ?? b.createdAt)?.toDate?.();

        return {
          url: absoluteUrl(`/blogs/${encodeURIComponent(blogSlug(b.title))}`),
          lastModified: date instanceof Date ? date : undefined,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        };
      });
  } catch (err) {
    // A Firestore hiccup must never take the whole sitemap down.
    console.error("sitemap: could not load blogs", err);

    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = PAGES.map((p) => ({
    url: absoluteUrl(p.path),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  return [...pages, ...(await getBlogEntries())];
}
