import { collection, getDocs } from "firebase/firestore";

import { db } from "@/config/firebase";
import { postSlug } from "@/config/seo";
import { blogPlainText, cleanFaqs, type BlogFaq } from "@/lib/blog-text";

export { blogPlainText };

/** A blog post as plain, serialisable data (safe to pass to client components). */
export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  author: string;
  category: string;
  /** Lexical editor state, as stored in Firestore (JSON string). */
  content: string;
  metaTitle?: string;
  metaDesc?: string;
  imageURL: string;
  /** FAQs added with the dashboard fields. */
  faqs: BlogFaq[];
  /** JSON-LD pasted in the dashboard. */
  customSchema?: string;
  createdAtMs: number;
  createdAtISO: string | null;
  updatedAtISO: string | null;
};

const toDate = (v: any): Date | null =>
  v && typeof v.toDate === "function" ? v.toDate() : null;

/** All blog posts, newest first. Runs on the server. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const snapshot = await getDocs(collection(db, "blogs"));

  return snapshot.docs
    .map((doc) => {
      const data = doc.data();
      const created = toDate(data.createdAt);
      const updated = toDate(data.updatedAt);
      const title: string = data.title ?? "";

      return {
        id: doc.id,
        slug: postSlug(data),
        title,
        author: data.author ?? "",
        category: data.category ?? "",
        content:
          typeof data.content === "string"
            ? data.content
            : data.content
              ? JSON.stringify(data.content)
              : "",
        metaTitle: data.metaTitle || undefined,
        metaDesc: data.metaDesc || undefined,
        imageURL: data.imageURL ?? "",
        faqs: cleanFaqs(data.faqs),
        customSchema: data.customSchema || undefined,
        createdAtMs: created ? created.getTime() : 0,
        createdAtISO: created ? created.toISOString() : null,
        updatedAtISO: updated ? updated.toISOString() : null,
      };
    })
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
}

/** Plain text of a Lexical editor state, for excerpts and meta descriptions. */
/** Cut text at a word boundary so it fits `max` characters. */
export function clampText(text: string, max: number, ellipsis = true): string {
  const clean = text.replace(/\s+/g, " ").trim();

  if (clean.length <= max) return clean;
  const room = ellipsis ? max - 1 : max;
  const cut = clean.slice(0, room + 1).replace(/\s+\S*$/, "");

  return cut.replace(/[\s,:;\-–—]+$/, "") + (ellipsis ? "…" : "");
}
