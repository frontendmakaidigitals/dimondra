"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRef } from "react";

import { parseCustomSchema } from "@/lib/blog-schema";
import { blogFaqs, type BlogFaq } from "@/lib/blog-text";

const field =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base outline-none focus:border-teal-700 focus:ring-1 focus:ring-teal-700";

/** The message to show when these fields cannot be saved yet, or null. */
export function extraFieldsError(
  faqs: BlogFaq[],
  schema: string,
): string | null {
  const half = faqs.findIndex((f) => !f.question.trim() !== !f.answer.trim());

  if (half >= 0) return `FAQ ${half + 1} needs both a question and an answer.`;

  return parseCustomSchema(schema).error ?? null;
}

export function BlogExtraFields({
  faqs,
  onFaqsChange,
  schema,
  onSchemaChange,
  content,
}: {
  faqs: BlogFaq[];
  onFaqsChange: (faqs: BlogFaq[]) => void;
  schema: string;
  onSchemaChange: (schema: string) => void;
  /** The article, to warn when it already has FAQs. */
  content: unknown;
}) {
  const list = useRef<HTMLDivElement>(null);
  const parsed = parseCustomSchema(schema);
  const inArticle = blogFaqs(content).length;

  const update = (index: number, change: Partial<BlogFaq>) =>
    onFaqsChange(faqs.map((f, i) => (i === index ? { ...f, ...change } : f)));

  const add = () => {
    onFaqsChange([...faqs, { question: "", answer: "" }]);
    // Move to the new question once it is on the page.
    setTimeout(() => {
      const inputs = list.current?.querySelectorAll<HTMLInputElement>("input");

      inputs?.[inputs.length - 1]?.focus();
    });
  };

  return (
    <>
      <div className="col-span-2">
        <h2 className="text-lg font-semibold">FAQs</h2>
        <p className="mb-3 text-sm text-slate-600">
          Shown as an accordion below the article. FAQ schema is created
          automatically.
        </p>
        {inArticle > 0 && (
          <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
            The article already has {inArticle} FAQ{inArticle > 1 ? "s" : ""} in
            it. Add only new questions here.
          </p>
        )}
        <div ref={list} className="space-y-4">
          {faqs.map((faq, i) => (
            <fieldset
              key={i}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-medium">FAQ {i + 1}</span>
                <button
                  aria-label={`Remove FAQ ${i + 1}`}
                  className="flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-red-700 hover:bg-red-50"
                  type="button"
                  onClick={() => onFaqsChange(faqs.filter((_, n) => n !== i))}
                >
                  <Trash2 aria-hidden="true" size={16} /> Remove
                </button>
              </div>
              <label className="mb-3 block text-sm font-medium">
                Question
                <input
                  className={`${field} mt-1.5 font-normal`}
                  placeholder="Type the question"
                  type="text"
                  value={faq.question}
                  onChange={(e) => update(i, { question: e.target.value })}
                  onKeyDown={(e) => {
                    // Enter must not submit the whole blog form.
                    if (e.key === "Enter") e.preventDefault();
                  }}
                />
              </label>
              <label className="block text-sm font-medium">
                Answer
                <textarea
                  className={`${field} mt-1.5 font-normal`}
                  placeholder="Type the answer"
                  rows={3}
                  value={faq.answer}
                  onChange={(e) => update(i, { answer: e.target.value })}
                />
              </label>
            </fieldset>
          ))}
        </div>
        <button
          className="mt-4 flex items-center gap-2 rounded-lg border border-teal-700 px-4 py-2.5 font-medium text-teal-800 hover:bg-teal-50"
          type="button"
          onClick={add}
        >
          <Plus aria-hidden="true" size={18} /> Add FAQ
        </button>
      </div>

      <div className="col-span-2">
        <label className="text-lg font-semibold" htmlFor="customSchema">
          Schema (optional)
        </label>
        <p className="mb-3 text-sm text-slate-600" id="customSchemaHelp">
          Leave empty for normal posts: article and FAQ schema are created
          automatically. Code pasted here replaces the automatic schema of the
          same type.
        </p>
        <textarea
          aria-describedby="customSchemaHelp customSchemaStatus"
          aria-invalid={Boolean(parsed.error)}
          className={`${field} font-mono !text-sm`}
          id="customSchema"
          placeholder={
            '{ "@context": "https://schema.org", "@type": "VideoObject", ... }'
          }
          rows={6}
          spellCheck={false}
          value={schema}
          onChange={(e) => onSchemaChange(e.target.value)}
        />
        <p
          className={`mt-1.5 text-sm ${parsed.error ? "text-red-700" : "text-teal-800"}`}
          id="customSchemaStatus"
          role="status"
        >
          {parsed.error ??
            (parsed.types.length
              ? `Schema found: ${parsed.types.join(", ")}`
              : schema.trim()
                ? "The website already creates this schema, so nothing will be added."
                : "")}
        </p>
      </div>
    </>
  );
}
