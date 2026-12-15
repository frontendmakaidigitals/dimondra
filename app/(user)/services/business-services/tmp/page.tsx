import type { Metadata } from "next";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Calculator,
  CalendarCheck,
  Check,
  Clock,
  Coins,
  CreditCard,
  FileSignature,
  Globe,
  Handshake,
  Headphones,
  Layers,
  MessageCircle,
  Monitor,
  Phone,
  PhoneCall,
  Scale,
  ShieldCheck,
  UserCheck,
  UserSearch,
  Users,
  Workflow,
} from "lucide-react";

import { Poppins } from "next/font/google";

import { db } from "@/config/firebase";

import FaqTabs, { type FaqGroup } from "../_components/faq-tabs";
import LeadForm from "../_components/lead-form";
import "./business-services.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Business Support, HR, Offshore Staffing & EOR in the UAE | Dimondra",
  description:
    "Dimondra is a multi-service business support company in the UAE offering HR, recruitment, offshore staffing, Employer of Record (EOR), IT & digital, call center, payroll and legal services across the UAE, Saudi Arabia, India and Egypt. Book a free consultation.",
  keywords: [
    "business support UAE",
    "HR services Dubai",
    "recruitment UAE",
    "offshore staffing Egypt",
    "offshore staffing India",
    "EOR Saudi Arabia",
    "Employer of Record EOR",
    "call center UAE",
    "payroll services",
  ],
  openGraph: {
    title:
      "Business Support, HR, Offshore Staffing & EOR in the UAE | Dimondra",
    description:
      "One partner for HR, recruitment, offshore staffing, EOR, call center, payroll and legal support across the UAE, Saudi Arabia, India and Egypt.",
    type: "website",
    images: ["/services/office.webp"],
  },
};

// Blog cards are read from Firestore; refresh them every 5 minutes.
export const revalidate = 300;

/* ------------------------------------------------------------------ data */

const heroFeatures = [
  { label: "End-to-End UAE Business Support", icon: Briefcase },
  { label: "HR, Staffing & EOR Expertise", icon: Users },
  { label: "Offshore Teams in India & Egypt", icon: Globe },
  { label: "24/7 Support Capability", icon: Clock },
];

const services: {
  title: string;
  desc: string;
  icon: typeof Users;
  href?: string;
}[] = [
  {
    title: "HR Management",
    desc: "Policies, performance management, compensation and governance built into a structured, efficient HR system for your team.",
    icon: Users,
    href: "/Services/HR-Services/Hr-Operations",
  },
  {
    title: "Recruitment & Staffing",
    desc: "Permanent, contract and executive search across the UAE, Saudi Arabia, India and Egypt.",
    icon: UserSearch,
    href: "/Services/HR-Services/Staffing-Solution",
  },
  {
    title: "Offshore Staffing",
    desc: "Dedicated offshore professionals in India or Egypt, fully managed and integrated into your workflow.",
    icon: Globe,
  },
  {
    title: "Employer of Record (EOR)",
    desc: "Hire talent in new markets without setting up an entity. We handle contracts, payroll and local compliance.",
    icon: ShieldCheck,
  },
  {
    title: "IT & Digital Solutions",
    desc: "Web design, development and digital infrastructure that make your business look established and run reliably.",
    icon: Monitor,
    href: "/Services/Business-Services/It-Support",
  },
  {
    title: "Call Center Services",
    desc: "Inbound and outbound call center teams that keep your operations and customer experience running smoothly.",
    icon: PhoneCall,
    href: "/Services/Business-Services/Call-Center",
  },
  {
    title: "Payroll & Accounting",
    desc: "Accurate, compliant payroll and accounting across multiple countries and currencies, on a fixed schedule.",
    icon: CreditCard,
  },
  {
    title: "Legal & Compliance",
    desc: "Contracts, corporate governance and regulatory support so your business stays protected and compliant.",
    icon: Scale,
    href: "/Services/Organization-Consulting/Legal-Management",
  },
];

const industryChips = [
  "Logistics & Supply Chain",
  "Healthcare",
  "Retail & E-commerce",
  "Real Estate",
  "Hospitality",
  "Technology & SaaS",
  "Manufacturing",
  "Food & Beverage",
  "Financial Services",
  "Construction",
  "Education",
  "Media & Telecom",
];

const packages = [
  {
    name: "Offshore Staffing — Starter",
    title: "1 Dedicated Professional",
    oldPrice: "AED 5,999",
    price: "AED 4,499",
    unit: "/ professional / month",
    tag: "Most Popular",
    popular: true,
    cta: "Get Started Today",
    features: [
      "1 offshore professional (India or Egypt)",
      "Recruitment, vetting & onboarding",
      "Monthly payroll & HR administration",
      "Dedicated account manager",
      "Hardware & connectivity setup",
    ],
  },
  {
    name: "Employer of Record — Single Market",
    title: "Compliant Hiring, No Entity",
    price: "AED 6,500",
    unit: "/ employee / month",
    cta: "Request a Quote",
    features: [
      "EOR in 1 country (UAE, Egypt, India or KSA)",
      "Local employment contracts",
      "Payroll, tax & social compliance",
      "Visa & sponsorship support (where applicable)",
      "Monthly compliance reporting",
    ],
  },
  {
    name: "Complete HR Outsource",
    title: "Your Outsourced HR Department",
    price: "AED 9,999",
    unit: "/ month",
    tag: "Best Value",
    cta: "Outsource My HR",
    features: [
      "HR policies & employee handbook",
      "Recruitment & onboarding pipeline",
      "Payroll & performance management",
      "Compliance & governance oversight",
      "Dedicated HR business partner",
    ],
  },
  {
    name: "Call Center Bundle",
    title: "Inbound & Outbound Team",
    price: "AED 12,000",
    unit: "/ month",
    cta: "Build My Team",
    features: [
      "Dedicated inbound & outbound agents",
      "Telephony infrastructure & CRM setup",
      "Quality assurance & call monitoring",
      "Performance & SLA reporting",
      "Flexible scaling by season",
    ],
  },
];

const stats = [
  { num: "4", lbl: "Countries Served", icon: Globe },
  { num: "2", lbl: "Offshore Talent Hubs", icon: Building2 },
  { num: "15+", lbl: "Service Verticals", icon: Layers },
  { num: "24/7", lbl: "Support Capability", icon: Headphones },
];

const steps = [
  {
    title: "Book A Free Consultation",
    desc: "We start with a no-obligation call to understand your goals, headcount, locations and timeline, then recommend the right way forward.",
    icon: CalendarCheck,
  },
  {
    title: "Tailored Solution Design",
    desc: "Our advisors map the right mix of staffing, Employer of Record, HR and operational support to your objectives and budget.",
    icon: FileSignature,
  },
  {
    title: "Talent Sourcing & Onboarding",
    desc: "We recruit, vet and onboard the right professionals and integrate them into your tools, processes and working hours.",
    icon: UserCheck,
  },
  {
    title: "Payroll, Compliance & HR",
    desc: "We take care of contracts, payroll, statutory compliance and day-to-day HR, so your team can focus on delivery.",
    icon: Calculator,
  },
  {
    title: "Ongoing Support & Scaling",
    desc: "A dedicated account manager stays close to your team and scales services up or down as your business grows.",
    icon: Handshake,
  },
];

const features = [
  {
    title: "Dedicated Talent Pools",
    desc: "Pre-vetted professionals across the UAE, Saudi Arabia, India and Egypt, ready when you are.",
    icon: Users,
  },
  {
    title: "Cost-Effective Scaling",
    desc: "Grow your team without the fixed overhead of entities, offices and local HR infrastructure.",
    icon: Coins,
  },
  {
    title: "Compliance-First Approach",
    desc: "Contracts, payroll and governance handled to local law in every market we operate in.",
    icon: ShieldCheck,
  },
  {
    title: "Multi-Country Coverage",
    desc: "One partner for hiring and operations across four countries and multiple jurisdictions.",
    icon: Globe,
  },
  {
    title: "Seamless Integration",
    desc: "Your offshore and EOR teams work in your tools, your hours and your culture.",
    icon: Workflow,
  },
  {
    title: "24/7 Operations",
    desc: "Call center and support teams that keep your business running across every time zone.",
    icon: Clock,
  },
];

const locations = [
  {
    name: "KSA",
    tag: "EOR & HR Support",
    desc: "Employer of Record, HR and business support for teams hiring and operating in Saudi Arabia.",
    img: "/locations/ksa.webp",
    href: "/locations/ksa",
  },
  {
    name: "UAE",
    tag: "HQ",
    desc: "Our home market. Full HR, staffing, EOR, call center and business support services across the Emirates.",
    img: "/locations/uae.webp",
    href: "/locations/uae",
  },
  {
    name: "India",
    tag: "Offshore Hub",
    desc: "A large talent pool for IT, finance, back-office and customer support teams, fully managed by Dimondra.",
    img: "/locations/red-fort.webp",
    href: "/locations/india",
  },
  {
    name: "Egypt",
    tag: "Offshore Hub",
    desc: "A primary offshore talent hub for skilled, cost-effective professionals across HR, IT and operations.",
    img: "/locations/egypt.webp",
    href: "/locations/egypt",
  },
];

const industrySlides = [
  { label: "Logistics", img: "/services/distribution.webp" },
  { label: "Healthcare", img: "/services/healthcare.webp" },
  { label: "Retail & E-commerce", img: "/services/retail.webp" },
  { label: "Real Estate", img: "/services/realestate.webp" },
  { label: "Hospitality", img: "/services/hospitality.webp" },
  { label: "Technology & SaaS", img: "/services/Technology.webp" },
  { label: "Manufacturing", img: "/services/manufacturing.webp" },
  { label: "Financial Services", img: "/services/financial-services.webp" },
];

const faqGroups: FaqGroup[] = [
  {
    name: "General",
    items: [
      {
        q: "What services does Dimondra provide?",
        a: "Dimondra is a multi-service business support company. We provide HR management, recruitment and staffing, offshore staffing, Employer of Record (EOR), IT and digital solutions, inbound and outbound call center services, payroll and accounting, and legal and compliance support across the UAE, Saudi Arabia, India and Egypt.",
      },
      {
        q: "Which countries does Dimondra operate in?",
        a: "We deliver services across four countries: the United Arab Emirates (our HQ), Saudi Arabia, India and Egypt. Our offshore staffing is delivered primarily from India and Egypt, while our EOR solution covers all four countries.",
      },
      {
        q: "How do I engage Dimondra for my business?",
        a: "Start with a free consultation. We assess your goals, headcount, locations and timeline, then design a tailored mix of staffing, EOR, HR and operational support. Once agreed, we handle sourcing, onboarding, payroll and ongoing management.",
      },
      {
        q: "Do you work with startups and SMEs, or only large companies?",
        a: "Both. We specifically help startups and SMEs get flexible access to HR, recruitment, administration, IT, payroll and operational support, without the cost and overhead of building these functions in-house. We also scale dedicated teams for larger organisations.",
      },
    ],
  },
  {
    name: "Offshore Staffing",
    items: [
      {
        q: "What is offshore staffing?",
        a: "Offshore staffing means hiring dedicated professionals in another country who work as part of your team, but are employed and managed by a local provider. You direct their work; we handle recruitment, employment, payroll, HR and infrastructure.",
      },
      {
        q: "India or Egypt — how do I choose?",
        a: "Both are strong, English-capable talent hubs. India offers a very large pool of IT, finance, back-office and customer support professionals, while Egypt is often chosen for skilled HR, IT and finance roles with Arabic language skills and close time-zone overlap with the Gulf. We help you choose based on role, cost, language and time-zone fit.",
      },
      {
        q: "Who manages the offshore team day to day?",
        a: "You do. Offshore professionals work within your tools, processes and working hours, reporting to your managers. Dimondra handles the employment side — payroll, HR, compliance, hardware and connectivity — and provides a dedicated account manager to keep everything running smoothly.",
      },
      {
        q: "How quickly can an offshore team be up and running?",
        a: "Timelines depend on role complexity and headcount, but a single professional can typically be sourced and onboarded within a few weeks. We agree a realistic timeline with you during the consultation and keep you updated at every stage.",
      },
    ],
  },
  {
    name: "Employer of Record",
    items: [
      {
        q: "What is an Employer of Record (EOR)?",
        a: "An Employer of Record is a service that lets you hire an employee in a country without setting up a local legal entity. The EOR becomes the legal employer for payroll, tax and compliance purposes, while you direct the employee's day-to-day work.",
      },
      {
        q: "When should I use EOR instead of incorporating?",
        a: "EOR is ideal when you want to hire one or a small number of people in a new market, test a market before investing in an entity, or move quickly without the time and cost of incorporation. If you plan to build a large, permanent local operation, incorporating may become more cost-effective over time.",
      },
      {
        q: "Which countries does Dimondra's EOR cover?",
        a: "Our EOR solution covers the UAE, Egypt, India and Saudi Arabia. This lets you hire across the region with a single partner, using consistent contracts, payroll and compliance reporting.",
      },
      {
        q: "Does EOR include payroll and tax compliance?",
        a: "Yes. The EOR handles local employment contracts, payroll, statutory tax and social-contribution compliance, and ongoing reporting. You receive a single, predictable monthly invoice per employee, and we manage the regulatory detail behind the scenes.",
      },
    ],
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  ),
};

/* --------------------------------------------------------------- blogs */

interface BlogCard {
  title: string;
  image: string;
  excerpt: string;
  author: string;
  date: string;
  href: string;
}

/** Collect plain text from a serialized Lexical editor state. */
function lexicalText(content: unknown): string {
  let state = content;
  if (typeof state === "string") {
    try {
      state = JSON.parse(state);
    } catch {
      return "";
    }
  }
  const parts: string[] = [];
  const walk = (node: any) => {
    if (!node || parts.join(" ").length > 220) return;
    if (typeof node.text === "string") parts.push(node.text);
    if (Array.isArray(node.children)) node.children.forEach(walk);
  };
  walk((state as any)?.root);
  const text = parts.join(" ").replace(/\s+/g, " ").trim();
  return text.length > 140 ? `${text.slice(0, 140).trimEnd()}…` : text;
}

async function getLatestBlogs(): Promise<BlogCard[]> {
  try {
    const snapshot = await getDocs(collection(db, "blogs"));
    return snapshot.docs
      .map((doc) => {
        const d = doc.data();
        const created = d.createdAt?.toDate
          ? (d.createdAt.toDate() as Date)
          : null;
        const title: string = d.title ?? "";
        return {
          title,
          image: d.imageURL ?? "",
          excerpt: lexicalText(d.content),
          author: d.author ?? "",
          time: created?.getTime() ?? 0,
          date: created
            ? created.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "",
          href: `/blogs/${encodeURIComponent(title.toLowerCase().replace(/\s+/g, "-"))}`,
        };
      })
      .filter((b) => b.title)
      .sort((a, b) => b.time - a.time)
      .slice(0, 3)
      .map(({ time: _time, ...card }) => card);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}

/* ---------------------------------------------------------------- page */

const PHONE = "+971562787553";
const PHONE_LABEL = "+971 56 278 7553";
const WHATSAPP = "https://wa.me/971562787553";

const Page = async () => {
  const blogs = await getLatestBlogs();

  return (
    <div className={`bsp ${poppins.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Without JS: show every FAQ group and answer. */}
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>.bsp [role=tabpanel][hidden]{display:block!important}.bsp .faq-a{grid-template-rows:1fr!important}.bsp .faq-tabs{display:none!important}</style>",
        }}
      />

      {/* Hero */}
      <section className="hero" aria-label="Introduction">
        <div className="hero-bg">
          <picture>
            <source
              media="(max-width: 900px)"
              srcSet="/services/dubai-skyline-hero-mobile.jpg"
            />
            <img
              src="/services/dubai-skyline-hero.jpg"
              alt=""
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className="hero-inner container">
          <p className="hero-kicker">One Partner, Four Countries, for</p>
          <h1>
            Business Support <span className="accent">in Dubai</span>
          </h1>
          <ul className="hero-feats">
            {heroFeatures.map(({ label, icon: Icon }) => (
              <li key={label}>
                <span className="hf-ico">
                  <Icon aria-hidden="true" strokeWidth={1.6} />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <div className="hero-cta">
            <a className="btn btn-gold" href="#consult">
              Book a Free Consultation
            </a>
            <a className="btn btn-outline" href="#packages">
              View Packages
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="sec" aria-labelledby="services-h">
        <div className="container">
          <div className="head">
            <h2 id="services-h">Our Business Support Services</h2>
            <p>
              We handle the operational backbone of your business, from hiring
              and paying your people to compliance and customer support, so you
              do not have to work with several different providers.
            </p>
          </div>
          <div className="svc-grid">
            {services.map(({ title, icon: Icon, href }) => {
              const body = (
                <>
                  <Icon aria-hidden="true" strokeWidth={1.3} />
                  <h3>{title}</h3>
                </>
              );

              return href ? (
                <Link key={title} href={href} className="svc-card">
                  {body}
                </Link>
              ) : (
                <a key={title} href="#consult" className="svc-card">
                  {body}
                </a>
              );
            })}
          </div>
          <div className="cta-row">
            <a className="btn btn-gold" href="#consult">
              Talk To Our Advisors
            </a>
            <p className="cta-note">
              We are a{" "}
              <Link href="/about">multi-service business support company</Link>{" "}
              in the UAE.
            </p>
          </div>
        </div>
      </section>

      {/* Industries band */}
      <section className="band" aria-label="Industries we support">
        <div className="container">
          <p className="band-title">
            The Business Support Partner For Teams Across Every Industry
          </p>
          <ul className="band-list">
            {industryChips.slice(0, 6).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="sec" aria-labelledby="pkg-h">
        <div className="container">
          <div className="head">
            <h2 id="pkg-h">Business Support Packages In The UAE</h2>
            <p>
              Take advantage of our starting packages and get your team and
              operations running without the overhead of building everything
              in-house.
            </p>
          </div>
          <div className="price-grid">
            {packages.map((p) => (
              <article
                key={p.name}
                className={`price-card${p.popular ? " popular" : ""}`}
              >
                {p.tag ? <span className="tag">{p.tag}</span> : null}
                <h3>{p.title}</h3>
                <p className="pkg-name">{p.name}</p>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>
                      <Check aria-hidden="true" strokeWidth={2.4} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="price-row">
                  {p.oldPrice ? (
                    <span className="old">Before {p.oldPrice}</span>
                  ) : null}
                  <span className="price">{p.price}*</span>
                  <span className="unit">{p.unit}</span>
                </div>
                <a className="btn btn-gold" href="#consult">
                  {p.cta}
                </a>
                <div className="instant">
                  <span>For instant response</span>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp us"
                  >
                    <MessageCircle aria-hidden="true" />
                  </a>
                  <a href={`tel:${PHONE}`} aria-label="Call us">
                    <Phone aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="cta-note center">
            *Indicative starting prices. Final pricing depends on role, scope,
            country and headcount. <a href="#consult">Request a custom quote</a>
          </p>
        </div>
      </section>

      {/* Stats band */}
      <section className="glance" aria-labelledby="stats-h">
        <div className="container glance-grid">
          <div>
            <h2 id="stats-h">Dimondra: A Glance In Numbers</h2>
            <p>
              If you are looking for a business support partner in the UAE and
              across the region, we can help. Learn about our approach and how
              Dimondra can support the way you want to work.
            </p>
            <a className="btn btn-gold" href="#consult">
              Request Our Company Profile
            </a>
          </div>
          <ul className="glance-stats">
            {stats.map(({ num, lbl, icon: Icon }) => (
              <li key={lbl}>
                <Icon aria-hidden="true" strokeWidth={1.3} />
                <div>
                  <strong>{num}</strong>
                  <span>{lbl}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Insights: latest real blog posts */}
      {blogs.length ? (
        <section id="insights" className="sec grey" aria-labelledby="ins-h">
          <div className="container">
            <div className="head">
              <h2 id="ins-h">
                The Practical Guide To Business Support In The UAE
              </h2>
              <p>
                Expert tips and practical guides on hiring, HR and operations
                across the UAE and the wider region.
              </p>
            </div>
            <div className="blog-grid">
              {blogs.map((b) => (
                <article key={b.href} className="blog-card">
                  <Link className="thumb" href={b.href} aria-label={b.title}>
                    {b.image ? (
                      <img src={b.image} alt={b.title} loading="lazy" />
                    ) : null}
                  </Link>
                  <div className="body">
                    <h3>
                      <Link href={b.href}>{b.title}</Link>
                    </h3>
                    <p className="meta">
                      {[b.date, b.author].filter(Boolean).join(" | ") ||
                        "Dimondra Insights"}
                    </p>
                    {b.excerpt ? <p className="exc">{b.excerpt}</p> : null}
                    <Link className="more" href={b.href}>
                      Read More »
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="cta-row">
              <Link className="btn btn-gold" href="/blogs">
                Read All Articles
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* Steps */}
      <section className="sec" aria-labelledby="steps-h">
        <div className="container">
          <div className="head">
            <h2 id="steps-h">Steps To Get Started With Dimondra</h2>
            <p>
              Our team is here to help you through each stage of setting up your
              support operation in the UAE and beyond.
            </p>
          </div>
          <div className="step-grid">
            {steps.map(({ title, desc, icon: Icon }, i) => (
              <article key={title} className="step-card">
                <div className="step-top">
                  <Icon aria-hidden="true" strokeWidth={1.4} />
                  <h3>
                    {i + 1}. {title}
                  </h3>
                </div>
                <p>{desc}</p>
              </article>
            ))}
            <a className="step-photo" href="#consult">
              <img src="/services/consultation.webp" alt="" loading="lazy" />
              <span className="cap">Start Your Journey With Dimondra</span>
              <span className="go" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Why Dimondra */}
      <section className="why" aria-labelledby="why-h">
        <div className="container">
          <div className="head on-dark">
            <h2 id="why-h">
              Dimondra Is Your Trusted Partner For Business Support
            </h2>
            <p>
              With dedicated talent pools across four countries, we help
              businesses scale efficiently and stay compliant.
            </p>
          </div>
          <div className="why-grid">
            {features.map(({ title, desc, icon: Icon }) => (
              <article key={title}>
                <Icon aria-hidden="true" strokeWidth={1.2} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
          <div className="cta-row">
            <a className="btn btn-gold" href="#consult">
              Talk To An Advisor
            </a>
            <p className="cta-note on-dark">
              Connect and partner with Dimondra business support
            </p>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section id="locations" className="sec" aria-labelledby="loc-h">
        <div className="container">
          <div className="head">
            <h2 id="loc-h">Business Support Across The Region</h2>
            <p>
              When planning your team, consider where your people work best.
              Compare the countries we cover and choose the right fit for your
              business.
            </p>
          </div>
          <div className="loc-grid">
            {locations.map((l) => (
              <Link
                key={l.name}
                className="loc-card"
                href={l.href}
                aria-label={`Dimondra in ${l.name}: ${l.tag}`}
              >
                <img src={l.img} alt="" loading="lazy" />
                <span className="name">{l.name}</span>
                <span className="sub">{l.tag}</span>
              </Link>
            ))}
          </div>
          <div className="cta-row">
            <a className="btn btn-gold" href="#consult">
              Make Your Choice
            </a>
          </div>
        </div>
      </section>

      {/* Appointment banner */}
      <section className="appt" aria-labelledby="appt-h">
        <img src="/services/workplace.webp" alt="" loading="lazy" />
        <div className="appt-inner">
          <h2 id="appt-h">Book A Free Appointment</h2>
          <p>
            You can call or text us anytime. Our business support consultants
            are ready to help and will guide you through every step.
          </p>
          <div className="appt-cta">
            <a
              className="pill"
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us <MessageCircle aria-hidden="true" />
            </a>
            <a className="pill" href={`tel:${PHONE}`}>
              {PHONE_LABEL} <Phone aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec" aria-labelledby="faq-h">
        <div className="container">
          <div className="head">
            <h2 id="faq-h">Frequently Asked Questions</h2>
            <p>
              Visit us for more information and{" "}
              <Link href="/contact">get in touch</Link>.
            </p>
          </div>
          <FaqTabs groups={faqGroups} />
        </div>
      </section>

      {/* Industries */}
      <section className="sec flush" aria-labelledby="ind-h">
        <div className="container">
          <div className="head">
            <h2 id="ind-h">Top Industries We Support</h2>
            <p>Discover where Dimondra teams make the biggest difference.</p>
          </div>
        </div>
        <div className="ind-grid">
          {industrySlides.map((s) => (
            <div key={s.label} className="ind-tile">
              <img src={s.img} alt={`${s.label} industry`} loading="lazy" />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation */}
      <section id="consult" className="sec grey" aria-labelledby="con-h">
        <div className="container consult-grid">
          <div className="consult-text">
            <h2 id="con-h">
              Dimondra: Business Support Consultancy For Growing Teams
            </h2>
            <p>
              We map the right mix of staffing, Employer of Record, HR and
              operational support to your goals, across the UAE, Saudi Arabia,
              India and Egypt.
            </p>
            <div className="promise">
              <div>
                <BadgeCheck aria-hidden="true" strokeWidth={1.5} />
                <h3>Free Consultation</h3>
                <p>
                  A no-obligation call with an advisor to understand your team,
                  locations and timeline.
                </p>
              </div>
              <div>
                <ShieldCheck aria-hidden="true" strokeWidth={1.5} />
                <h3>Fast, Clear Answers</h3>
                <p>
                  An advisor replies within one business day with a clear,
                  tailored proposal.
                </p>
              </div>
            </div>
            <h3 className="loc-title">Locations</h3>
            <p className="loc-links">
              {locations.map((l, i) => (
                <span key={l.name}>
                  {i ? " | " : ""}
                  <Link href={l.href}>{l.name}</Link>
                </span>
              ))}
            </p>
            <a className="call-link" href={`tel:${PHONE}`}>
              <Phone aria-hidden="true" /> {PHONE_LABEL}
            </a>
          </div>
          <LeadForm />
        </div>
      </section>
    </div>
  );
};

export default Page;
