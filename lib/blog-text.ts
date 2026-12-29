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

export type BlogFaq = { question: string; answer: string };

/** A run of normal article blocks, or a run of questions with their answer blocks. */
export type ArticlePart =
  | { type: "blocks"; nodes: any[] }
  | { type: "faqs"; items: { question: string; nodes: any[] }[] };

const FAQ_HEADING = /^(frequently asked questions|faqs?)\s*($|[:(\-–—])/i;

/** "Q1: Question?" and its answer written in one paragraph, split at the line break. */
function inlineFaq(node: any): { question: string; nodes: any[] } | null {
  if (node.type !== "paragraph") return null;
  const children: any[] = node.children ?? [];
  const cut = children.findIndex((c) => c.type === "linebreak");

  if (cut < 1) return null;
  const match = blogPlainText({
    root: { children: children.slice(0, cut) },
  }).match(/^Q\s?\d+\s*[:.)]\s*(.+)$/i);
  const answer = { ...node, children: children.slice(cut + 1) };

  return match && blogPlainText({ root: answer })
    ? { question: match[1], nodes: [answer] }
    : null;
}

/** Splits an article so the questions under an FAQ heading can be shown as an accordion. */
export function splitArticle(nodes: any[]): ArticlePart[] {
  const parts: ArticlePart[] = [];
  const text = (node: any) => blogPlainText({ root: node });
  let faqLevel = 0;
  let open = false; // true while blocks belong to the last question

  const addBlock = (node: any) => {
    const last = parts[parts.length - 1];

    if (last?.type === "blocks") last.nodes.push(node);
    else parts.push({ type: "blocks", nodes: [node] });
  };
  const addFaq = (item: { question: string; nodes: any[] }) => {
    const last = parts[parts.length - 1];

    if (last?.type === "faqs") last.items.push(item);
    else parts.push({ type: "faqs", items: [item] });
  };

  for (const node of nodes) {
    const level = node.type === "heading" ? Number(node.tag.slice(1)) : 0;

    if (level && (!faqLevel || level <= faqLevel)) {
      faqLevel = FAQ_HEADING.test(text(node)) ? level : 0;
      open = false;
      addBlock(node);
      continue;
    }
    if (level && text(node)) {
      addFaq({ question: text(node), nodes: [] });
      open = true;
      continue;
    }
    const inline = faqLevel && !open ? inlineFaq(node) : null;
    const last = parts[parts.length - 1];

    if (inline) addFaq(inline);
    else if (open && last?.type === "faqs")
      last.items[last.items.length - 1].nodes.push(node);
    else if (!faqLevel || last?.type !== "faqs" || text(node)) addBlock(node);
  }

  return parts;
}

/** Questions and answers written inside the article, for FAQ schema. */
export function blogFaqs(content: unknown): BlogFaq[] {
  try {
    const state = typeof content === "string" ? JSON.parse(content) : content;

    return splitArticle((state as any).root.children)
      .flatMap((part) => (part.type === "faqs" ? part.items : []))
      .map((f) => ({
        question: f.question,
        answer: blogPlainText({ root: { children: f.nodes } }),
      }))
      .filter((f) => f.question && f.answer);
  } catch {
    return [];
  }
}

/** FAQs from the dashboard fields: trimmed, without empty ones or ones already in the article. */
export function cleanFaqs(faqs: unknown, inArticle: BlogFaq[] = []): BlogFaq[] {
  if (!Array.isArray(faqs)) return [];
  const key = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
  const seen = new Set(inArticle.map((f) => key(f.question)));

  return faqs
    .map((f) => ({
      question: String(f?.question ?? "").trim(),
      answer: String(f?.answer ?? "").trim(),
    }))
    .filter((f) => {
      if (!f.question || !f.answer || seen.has(key(f.question))) return false;
      seen.add(key(f.question));

      return true;
    });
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
