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

/** Questions and answers under a "Frequently Asked Questions" heading, for FAQ schema. */
export function blogFaqs(
  content: unknown,
): { question: string; answer: string }[] {
  try {
    const state = typeof content === "string" ? JSON.parse(content) : content;
    const text = (node: any) => blogPlainText({ root: node });
    const faqs: { question: string; answer: string }[] = [];
    let faqLevel = 0;

    for (const node of (state as any).root.children) {
      const level = node.type === "heading" ? Number(node.tag.slice(1)) : 0;

      if (level && (!faqLevel || level <= faqLevel)) {
        faqLevel = /^(frequently asked questions|faqs?)$/i.test(text(node))
          ? level
          : 0;
      } else if (level) {
        faqs.push({ question: text(node), answer: "" });
      } else if (faqLevel && faqs.length) {
        const last = faqs[faqs.length - 1];

        last.answer = `${last.answer} ${text(node)}`.trim();
      }
    }

    return faqs.filter((f) => f.question && f.answer);
  } catch {
    return [];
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
