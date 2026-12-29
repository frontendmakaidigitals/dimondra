import type { ReactNode } from "react";
import type { BlogFaq } from "@/lib/blog-text";

import { Plus } from "lucide-react";

/**
 * One question that opens to show its answer. Uses <details>, so the answer is
 * always in the page HTML for search engines and works without JavaScript.
 */
export function FaqItem({
  question,
  children,
}: {
  question: string;
  children: ReactNode;
}) {
  return (
    <details className="faq-item group mb-3 rounded-xl border border-slate-200 bg-white open:border-teal-600">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700 [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg font-semibold text-slate-900">{question}</h3>
        <Plus
          aria-hidden="true"
          className="shrink-0 text-teal-700 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
          size={20}
        />
      </summary>
      <div className="faq-answer px-5 pb-5">{children}</div>
    </details>
  );
}

/** FAQs added with the dashboard fields, shown below the article. */
export function BlogFaqList({
  faqs,
  heading = true,
}: {
  faqs: BlogFaq[];
  heading?: boolean;
}) {
  if (!faqs.length) return null;

  return (
    <section className="ContentEditable__root blog-article mt-10">
      {heading && (
        <h2 className="text-3xl font-semibold tracking-tight">
          Frequently Asked Questions
        </h2>
      )}
      {faqs.map((faq, i) => (
        <FaqItem key={i} question={faq.question}>
          <p className="whitespace-pre-line">{faq.answer}</p>
        </FaqItem>
      ))}
    </section>
  );
}
