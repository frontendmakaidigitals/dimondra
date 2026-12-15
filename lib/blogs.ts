import { collection, getDocs } from "firebase/firestore";

import { db } from "@/config/firebase";
import { blogSlug } from "@/config/seo";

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
        slug: blogSlug(title),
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
        createdAtMs: created ? created.getTime() : 0,
        createdAtISO: created ? created.toISOString() : null,
        updatedAtISO: updated ? updated.toISOString() : null,
      };
    })
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
}

/** Plain text of a Lexical editor state, for excerpts and meta descriptions. */
export function blogPlainText(content: string): string {
  try {
    const state = JSON.parse(content);
    const out: string[] = [];
    const walk = (node: any) => {
      if (typeof node?.text === "string") out.push(node.text);
      if (node?.type === "linebreak") out.push(" ");
      (node?.children ?? []).forEach(walk);
      if (["paragraph", "heading", "quote", "listitem"].includes(node?.type))
        out.push(" ");
    };
    walk(state.root);

    return out.join("").replace(/\s+/g, " ").trim();
  } catch {
    return "";
  }
}

/** Cut text at a word boundary so it fits `max` characters. */
export function clampText(text: string, max: number, ellipsis = true): string {
  const clean = text.replace(/\s+/g, " ").trim();

  if (clean.length <= max) return clean;
  const room = ellipsis ? max - 1 : max;
  const cut = clean.slice(0, room + 1).replace(/\s+\S*$/, "");

  return cut.replace(/[\s,:;\-–—]+$/, "") + (ellipsis ? "…" : "");
}
