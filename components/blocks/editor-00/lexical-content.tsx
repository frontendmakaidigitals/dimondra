import { Fragment, type CSSProperties, type ReactNode } from "react";

import { FaqItem } from "@/components/blog-faq";
import { editorTheme } from "@/components/editor/themes/editor-theme";
import { splitArticle } from "@/lib/blog-text";

/**
 * Renders a saved Lexical editor state as plain HTML, with the same theme
 * classes the editor uses. Unlike the read-only editor, this has no hooks,
 * so the article text is in the server-rendered HTML and search engines
 * can read it.
 */

// Lexical text format bit flags.
const FORMAT = {
  bold: 1,
  italic: 2,
  strikethrough: 4,
  underline: 8,
  code: 16,
  subscript: 32,
  superscript: 64,
};

const textTheme = editorTheme.text ?? {};
const headingTheme = (editorTheme.heading ?? {}) as Record<string, string>;
const listTheme = (editorTheme.list ?? {}) as Record<string, any>;

/** "color: red; font-size: 15px" -> { color: "red", fontSize: "15px" } */
function parseStyle(style?: string): CSSProperties | undefined {
  if (!style) return undefined;
  const out: Record<string, string> = {};

  style.split(";").forEach((decl) => {
    const i = decl.indexOf(":");

    if (i < 0) return;
    const prop = decl.slice(0, i).trim();
    const value = decl.slice(i + 1).trim();

    if (!prop || !value) return;
    out[prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = value;
  });

  return Object.keys(out).length ? (out as CSSProperties) : undefined;
}

function blockStyle(node: any): CSSProperties | undefined {
  const style: CSSProperties = {};

  if (["left", "right", "center", "justify"].includes(node.format)) {
    style.textAlign = node.format;
  }
  if (node.indent) style.paddingInlineStart = `${node.indent * 40}px`;

  return Object.keys(style).length ? style : undefined;
}

function renderText(node: any, key: number): ReactNode {
  const format: number = node.format ?? 0;
  const classes = [
    format & FORMAT.bold && textTheme.bold,
    format & FORMAT.italic && textTheme.italic,
    format & FORMAT.underline && format & FORMAT.strikethrough
      ? textTheme.underlineStrikethrough
      : [
          format & FORMAT.underline && textTheme.underline,
          format & FORMAT.strikethrough && textTheme.strikethrough,
        ]
          .filter(Boolean)
          .join(" "),
  ]
    .filter(Boolean)
    .join(" ");

  let el: ReactNode = (
    <span key={key} className={classes || undefined} style={parseStyle(node.style)}>
      {node.text}
    </span>
  );

  if (format & FORMAT.code) el = <code key={key} className={textTheme.code}>{el}</code>;
  if (format & FORMAT.subscript) el = <sub key={key}>{el}</sub>;
  if (format & FORMAT.superscript) el = <sup key={key}>{el}</sup>;

  return el;
}

function renderChildren(node: any, shift: number): ReactNode[] {
  return (node.children ?? []).map((child: any, i: number) =>
    renderNode(child, i, shift),
  );
}

/** Smallest heading level used in the article (1 for h1, 3 for h3, ...). */
function topHeadingLevel(node: any): number {
  let min = 7;
  const walk = (n: any) => {
    if (n?.type === "heading") {
      min = Math.min(min, Number(String(n.tag).slice(1)) || 7);
    }
    (n?.children ?? []).forEach(walk);
  };

  walk(node);

  return min;
}

function renderNode(node: any, key: number, shift: number): ReactNode {
  switch (node?.type) {
    case "text":
      return renderText(node, key);
    case "linebreak":
      return <br key={key} />;
    case "tab":
      return <span key={key}>{"\t"}</span>;
    case "paragraph":
      return (
        <p key={key} className={editorTheme.paragraph} style={blockStyle(node)}>
          {renderChildren(node, shift)}
        </p>
      );
    case "heading": {
      // The page title is the only H1, so the article's top headings become
      // H2 and the rest follow in order (each keeps its original look).
      const original = Number(String(node.tag).slice(1)) || 2;
      const level = Math.min(6, Math.max(2, original - shift));
      const Tag = `h${level}` as "h2";

      return (
        <Tag key={key} className={headingTheme[node.tag]} style={blockStyle(node)}>
          {renderChildren(node, shift)}
        </Tag>
      );
    }
    case "quote":
      return (
        <blockquote key={key} className={editorTheme.quote} style={blockStyle(node)}>
          {renderChildren(node, shift)}
        </blockquote>
      );
    case "list": {
      const ordered = node.listType === "number";
      const Tag = ordered ? "ol" : "ul";

      return (
        <Tag
          key={key}
          className={ordered ? listTheme.ol : listTheme.ul}
          start={ordered && node.start > 1 ? node.start : undefined}
        >
          {renderChildren(node, shift)}
        </Tag>
      );
    }
    case "listitem": {
      const nested = node.children?.some((c: any) => c.type === "list");

      return (
        <li
          key={key}
          className={nested ? listTheme.nested?.listitem : listTheme.listitem}
          value={node.value}
        >
          {renderChildren(node, shift)}
        </li>
      );
    }
    case "link":
    case "autolink":
      return (
        <a
          key={key}
          className={editorTheme.link}
          href={node.url}
          rel={node.rel ?? "noopener noreferrer"}
          target={node.target ?? undefined}
        >
          {renderChildren(node, shift)}
        </a>
      );
    case "table":
      return (
        <div key={key} className="my-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <tbody>{renderChildren(node, shift)}</tbody>
          </table>
        </div>
      );
    case "tablerow":
      return <tr key={key}>{renderChildren(node, shift)}</tr>;
    case "tablecell": {
      const isHeader = Boolean(node.headerState);
      const Tag = isHeader ? "th" : "td";

      return (
        <Tag
          key={key}
          className={`border border-slate-300 px-4 py-2 text-left align-top [&_p]:!mt-0 [&_p]:leading-6 ${
            isHeader ? "bg-teal-50 font-semibold" : "bg-white"
          }`}
          colSpan={node.colSpan > 1 ? node.colSpan : undefined}
          rowSpan={node.rowSpan > 1 ? node.rowSpan : undefined}
        >
          {renderChildren(node, shift)}
        </Tag>
      );
    }
    default:
      return node?.children ? <span key={key}>{renderChildren(node, shift)}</span> : null;
  }
}

export function LexicalContent({
  content,
  className = "",
}: {
  /** The saved editor state: a JSON string or an already parsed object. */
  content: string | object | null | undefined;
  className?: string;
}) {
  let state: any = content;

  if (typeof content === "string") {
    try {
      state = JSON.parse(content);
    } catch {
      return null;
    }
  }
  if (!state?.root) return null;

  // Shift headings so the highest one in the article is an H2.
  const shift = topHeadingLevel(state.root) - 2;

  return (
    <div className={`ContentEditable__root relative block ${className}`}>
      {splitArticle(state.root.children ?? []).map((part, i) =>
        part.type === "faqs" ? (
          <Fragment key={i}>
            {part.items.map((faq, j) => (
              <FaqItem key={j} question={faq.question}>
                {faq.nodes.map((node, k) => renderNode(node, k, shift))}
              </FaqItem>
            ))}
          </Fragment>
        ) : (
          <Fragment key={i}>
            {part.nodes.map((node, k) => renderNode(node, k, shift))}
          </Fragment>
        ),
      )}
    </div>
  );
}
