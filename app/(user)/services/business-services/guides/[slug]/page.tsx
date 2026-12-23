import type { Metadata } from "next";

import { Poppins } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";

import GuideCards from "../../_components/guide-cards";
import { SETUP_PAGE, guideHref, guides } from "../../_components/guides";
import "../../business-formation/business-formation.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);

  if (!guide) return {};

  return {
    title: `${guide.metaTitle ?? guide.title} | Dimondra`,
    description: guide.excerpt,
    alternates: { canonical: guideHref(slug) },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.excerpt,
      images: [guide.image],
    },
  };
}

const Page = async ({ params }: Props) => {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);

  if (!guide) notFound();

  return (
    <div className={`bsp ${poppins.variable}`}>
      <article>
        <header className="guide-hero">
          <div className="container">
            <Link href={`${SETUP_PAGE}#packages`}>Business Setup</Link>
            <h1>{guide.title}</h1>
            <p>{guide.excerpt}</p>
          </div>
        </header>
        <div className="guide-body">
          <img alt="" src={guide.image} />
          {guide.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.text?.map((t) => <p key={t}>{t}</p>)}
              {s.list ? (
                <ul>
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <p className="guide-note">
            This guide is general information. Rules and fees change, so check
            the current requirements with us before you apply.
          </p>
          <Link className="btn btn-gold" href={`${SETUP_PAGE}#consult`}>
            Book a Free Consultation
          </Link>
        </div>
      </article>
      <section aria-labelledby="more-h" className="sec grey">
        <div className="container">
          <div className="head">
            <h2 id="more-h">More Business Setup Guides</h2>
          </div>
          <GuideCards guides={guides.filter((g) => g.slug !== slug)} />
        </div>
      </section>
    </div>
  );
};

export default Page;
