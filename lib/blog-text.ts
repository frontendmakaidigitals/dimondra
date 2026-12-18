/** Plain text of a Lexical editor state (JSON string or object), for excerpts and SEO. */
export function blogPlainText(content: unknown): string {
  try {
    const state = typeof content === "string" ? JSON.parse(content) : content;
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

/** Date label that renders the same on the server and in the browser. */
export function blogDateLabel(ms: number | null | undefined): string {
  if (!ms) return "";
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
