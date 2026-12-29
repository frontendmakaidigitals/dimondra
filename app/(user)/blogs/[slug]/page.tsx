// app/blogs/[slug]/page.tsx (server component)
import { parseCustomSchema } from "@/lib/blog-schema";
import { blogDateLabel, blogFaqs, cleanFaqs } from "@/lib/blog-text";
import type { Metadata } from "next";
import BlogClient from "./BlogClient";

import { JsonLd } from "../../app_chunks/JsonLd";
import { ORG, SITE_URL, absoluteUrl, blogSlug } from "@/config/seo";
import { pageMetadata } from "@/config/metadata";
import {
  blogPlainText,
  clampText,
  getBlogPosts,
  type BlogPost,
} from "@/lib/blogs";

async function findBlog(slug: string): Promise<BlogPost | undefined> {
  const wanted = blogSlug(decodeURIComponent(slug));
  const blogs = await getBlogPosts();

  return blogs.find((b) => b.slug === wanted);
}

/** Title for Google: the admin's meta title, else the post title, kept under 60 characters. */
function seoTitle(blog: BlogPost): string {
  const base = (blog.metaTitle || blog.title).trim();
  // Some meta titles already end with the brand; don't add it twice.
  if (/\bdimondra\b/i.test(base)) return clampText(base, 60, false);
  const branded = `${base} | Dimondra`;

  if (branded.length <= 60) return branded;

  return clampText(base, 60, false);
}

/** Description for Google: 70–160 characters, from the meta description or the article text. */
function seoDescription(blog: BlogPost): string {
  const meta = (blog.metaDesc || "").trim();

  if (meta.length >= 70) return clampText(meta, 160);
  const text = blogPlainText(blog.content);
  const combined = meta ? `${meta}. ${text}` : text;

  return clampText(combined || blog.title, 160);
}

// 🔹 Metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await findBlog(slug);

  if (!blog) {
    return { title: "Blog not found | Dimondra", robots: { index: false } };
  }

  const meta = pageMetadata({
    title: seoTitle(blog),
    description: seoDescription(blog),
    path: `/blogs/${blog.slug}`,
    image: blog.imageURL || undefined,
    type: "article",
  });

  // Shares can show the full post title.
  return {
    ...meta,
    openGraph: { ...meta.openGraph, title: blog.metaTitle || blog.title },
    twitter: { ...meta.twitter, title: blog.metaTitle || blog.title },
  };
}

// 🔹 Page
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await findBlog(slug);

  if (!blog) {
    return <div className="p-8 text-center text-gray-500">Blog not found</div>;
  }

  const url = absoluteUrl(`/blogs/${blog.slug}`);
  const articleFaqs = blogFaqs(blog.content);
  const extraFaqs = cleanFaqs(blog.faqs, articleFaqs);
  const faqs = [...articleFaqs, ...extraFaqs];
  // Schema pasted in the dashboard replaces the automatic one of the same type.
  const custom = parseCustomSchema(blog.customSchema);
  const hasCustom = (...types: string[]) =>
    custom.types.some((t) => types.includes(t));

  return (
    <>
      {custom.nodes.map((node, i) => (
        <JsonLd key={i} data={node} />
      ))}
      {!hasCustom("BlogPosting", "Article", "NewsArticle") && <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: (blog.metaTitle || blog.title).slice(0, 110),
          description: seoDescription(blog),
          image: blog.imageURL ? [blog.imageURL] : undefined,
          datePublished: blog.createdAtISO || undefined,
          dateModified: blog.updatedAtISO || blog.createdAtISO || undefined,
          author: blog.author && blog.author !== ORG.name
            ? { "@type": "Person", name: blog.author }
            : { "@type": "Organization", name: ORG.name, url: SITE_URL },
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          url,
        }}
      />}
      {faqs.length > 0 && !hasCustom("FAQPage") && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }}
        />
      )}
      <BlogClient
        blog={{
          ...blog,
          customSchema: undefined,
          faqs: extraFaqs,
          faqInArticle: articleFaqs.length > 0,
          createdAt: blogDateLabel(blog.createdAtMs) || null,
          plainText: blogPlainText(blog.content),
        }}
      />
    </>
  );
}
