import type { Metadata } from "next";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  CalendarCheck,
  Coins,
  FileCheck,
  FileSignature,
  IdCard,
  Landmark,
  MapPin,
  Percent,
  Phone,
  Scale,
  ShieldCheck,
  Stamp,
} from "lucide-react";
import { Poppins } from "next/font/google";

import FaqTabs, { type FaqGroup } from "../_components/faq-tabs";
import GuideCards from "../_components/guide-cards";
import { guides, SETUP_PAGE } from "../_components/guides";
import LeadForm from "../_components/lead-form";
import TimedPopup from "../_components/timed-popup";
import PackageTabs, {
  type EmiratePackages,
  type SetupPackage,
} from "../_components/package-tabs";
import "./business-formation.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const TITLE = "Business Setup in Dubai & the UAE | Dimondra";
const DESCRIPTION =
  "Start your company in Dubai or any emirate. Dimondra handles mainland, free zone and offshore setup, trade licence, visas and bank account support.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SETUP_PAGE },
  keywords: [
    "business setup in Dubai",
    "company formation UAE",
    "mainland company setup",
    "free zone company setup",
    "offshore company UAE",
    "trade licence Dubai",
    "business setup Sharjah",
    "business setup Ajman",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    images: ["/services/office.webp"],
  },
};

/* ------------------------------------------------------------------ data */

const companyTypes = ["Mainland", "Free Zone", "Offshore"];

const heroChecklist = [
  { label: "Trade Name", note: "Checked and reserved", icon: FileSignature },
  { label: "Initial Approval", note: "Applied for and tracked", icon: Stamp },
  {
    label: "Trade Licence",
    note: "Issued in your company name",
    icon: FileCheck,
  },
  { label: "Visas & Emirates ID", note: "For owners and staff", icon: IdCard },
  { label: "Bank Account", note: "Documents and support", icon: Landmark },
];

/*
 * Starting prices. These are estimates based on UAE market rates (Dec 2026),
 * not confirmed Dimondra prices: get the client's approval before launch.
 */
const buildPackages = (o: {
  freeZones: string;
  mainlandAuthority: string;
  starter: string;
  plus: string;
  mainland: string;
  offshore: string;
}): SetupPackage[] => [
  {
    name: "Free Zone Starter",
    visa: "No visa",
    tag: "Simple Start",
    price: o.starter,
    features: [
      `Licence in ${o.freeZones}`,
      "100% foreign ownership",
      "Trade name and registration",
      "Company documents",
      "Bank account assistance",
    ],
  },
  {
    name: "Free Zone Plus",
    visa: "1 investor visa",
    tag: "Visa Included",
    price: o.plus,
    features: [
      "Everything in Free Zone Starter",
      "1 residence visa",
      "Medical and Emirates ID support",
      "Shared desk",
      "Corporate tax registration help",
    ],
  },
  {
    name: "Mainland",
    visa: "No visa",
    price: o.mainland,
    features: [
      `Licence from ${o.mainlandAuthority}`,
      "Sell anywhere in the UAE",
      "Trade name and initial approval",
      "Memorandum of Association",
      "Bank account assistance",
    ],
  },
  {
    name: "Offshore",
    visa: "For holding assets and shares",
    price: o.offshore,
    features: [
      "Registered through RAK ICC",
      "100% foreign ownership",
      "Registered agent for 1 year",
      "Registered address for 1 year",
      "Help with compliance checks",
    ],
  },
];

const packageGroups: EmiratePackages[] = [
  {
    emirate: "Dubai",
    packages: buildPackages({
      freeZones: "IFZA, Meydan or similar",
      mainlandAuthority: "Dubai Economy (DET)",
      starter: "14,900",
      plus: "19,900",
      mainland: "14,999",
      offshore: "12,999",
    }),
  },
  {
    emirate: "Sharjah",
    packages: buildPackages({
      freeZones: "SHAMS, SPC or similar",
      mainlandAuthority: "Sharjah Economy (SEDD)",
      starter: "5,999",
      plus: "13,999",
      mainland: "14,999",
      offshore: "12,999",
    }),
  },
  {
    emirate: "Ajman",
    packages: buildPackages({
      freeZones: "Ajman Free Zone",
      mainlandAuthority: "Ajman's economic department",
      starter: "5,999",
      plus: "13,499",
      mainland: "13,999",
      offshore: "12,999",
    }),
  },
];

const benefits = [
  {
    figure: "100%",
    title: "Foreign Ownership",
    desc: "Own your whole company in any free zone and for most mainland activities. No local partner needed.",
    icon: Building2,
  },
  {
    figure: "0%",
    title: "Tax On Your Salary",
    desc: "The UAE has no personal income tax, so you keep what you pay yourself.",
    icon: Coins,
  },
  {
    figure: "9%",
    title: "Corporate Tax",
    desc: "You pay nothing on the first AED 375,000 of taxable income, and 9% above that.",
    icon: Percent,
  },
  {
    figure: "40+",
    title: "Free Zones",
    desc: "Pick a zone that fits your industry and budget, from media and tech to trading and logistics.",
    icon: MapPin,
  },
  {
    figure: "10 Years",
    title: "Golden Visa",
    desc: "Investors and entrepreneurs who qualify can get residence for up to 10 years and bring their family.",
    icon: IdCard,
  },
  {
    figure: "3.67",
    title: "Dirhams To The Dollar",
    desc: "The dirham is fixed to the US dollar, which makes pricing and overseas payments easier to plan.",
    icon: Banknote,
  },
];

const services: {
  title: string;
  desc: string;
  icon: typeof Building2;
  href: string;
}[] = [
  {
    title: "Company Formation",
    desc: "We help you choose the right structure and location, then register the company for you.",
    icon: Building2,
    href: "#consult",
  },
  {
    title: "Trade Licence",
    desc: "Activity selection, trade name, approvals, licence issue and yearly renewals.",
    icon: FileCheck,
    href: "#consult",
  },
  {
    title: "Visas & Emirates ID",
    desc: "Investor, employee and family visas, including medical and Emirates ID steps.",
    icon: IdCard,
    href: "/services/hr-services/pro-services",
  },
  {
    title: "Corporate Bank Account",
    desc: "We prepare your documents and guide you through the bank's requirements.",
    icon: Landmark,
    href: "/services/hr-services/pro-services",
  },
  {
    title: "PRO Services",
    desc: "Government paperwork, attestations and approvals handled by our PRO team.",
    icon: Stamp,
    href: "/services/hr-services/pro-services",
  },
  {
    title: "Legal Documents",
    desc: "Memorandum of Association, shareholder agreements and company contracts.",
    icon: Scale,
    href: "/services/organization-consulting/legal-management",
  },
];

const steps = [
  {
    title: "Free Consultation",
    desc: "Tell us your activity, number of owners, visas needed and budget. We recommend the best setup.",
    icon: CalendarCheck,
  },
  {
    title: "Choose Your Location",
    desc: "We compare mainland, free zone and offshore choices, with a clear quote for each.",
    icon: MapPin,
  },
  {
    title: "Name & Approvals",
    desc: "We reserve your trade name, apply for initial approval and prepare the company documents.",
    icon: FileSignature,
  },
  {
    title: "Licence Issued",
    desc: "We submit the final application and fees. Once the licence is issued, your company is official.",
    icon: BadgeCheck,
  },
  {
    title: "Visas & Bank Account",
    desc: "We process your visas and Emirates ID, and support your corporate bank account application.",
    icon: IdCard,
  },
];

const faqGroups: FaqGroup[] = [
  {
    name: "General",
    items: [
      {
        q: "How do I start a business in the UAE?",
        a: "Decide what your business will do, choose mainland, free zone or offshore, and reserve a trade name. Then apply for approval, sign the company documents and pay for the licence. Visas and the bank account come after that. We guide you through each step.",
      },
      {
        q: "What is the best business to start in Dubai?",
        a: "The best choice is one that matches your skills, budget and customers. Trading, tourism, hospitality, technology, logistics and professional services are all active sectors. We can check the licence rules and costs for your idea before you commit.",
      },
      {
        q: "How long does it take to set up a company?",
        a: "It can take from a few days to several weeks, depending on the authority and whether your activity needs extra approvals. Visas and bank accounts take additional time after the licence is issued.",
      },
      {
        q: "What are the benefits of setting up in the UAE?",
        a: "You can keep full ownership in most cases, pay no personal income tax on your salary and reach customers across the Gulf, Asia, Africa and Europe. You can also sponsor residence visas for yourself, your family and your team.",
      },
      {
        q: "Can a foreigner own 100% of a company in Dubai?",
        a: "Yes. Free zone and offshore companies allow full foreign ownership, and so do most mainland activities. A small number of strategic activities have extra rules, so we check yours first.",
      },
      {
        q: "What is the difference between a free zone and a mainland company?",
        a: "A mainland company can sell directly across the UAE and bid for government work. A free zone company is registered with that zone and suits online, international or zone-based business. It may need extra approval to sell on the mainland.",
      },
      {
        q: "How do I choose the best location for my business?",
        a: "Look at where your customers are, what your activity is, how many visas you need and your budget. We compare suitable emirates and free zones for you, with a quote for each.",
      },
      {
        q: "Will my company pay corporate tax?",
        a: "The UAE charges 0% on taxable income up to AED 375,000 and 9% above that. Some free zone companies can pay 0% on qualifying income if they meet the conditions. All companies, including free zone ones, should register for corporate tax.",
      },
    ],
  },
  {
    name: "Visas & Banking",
    items: [
      {
        q: "How can I get an investor or partner visa?",
        a: "You can apply once your company is licensed and you are listed as an owner. The steps include an entry permit or status change, a medical test and Emirates ID. The length of the visa and any minimum share depend on the authority.",
      },
      {
        q: "What is the Golden Visa and how is it different?",
        a: "The Golden Visa is a renewable long-term residence visa of up to 10 years for people such as investors, entrepreneurs and skilled professionals who meet set conditions. Regular visas are shorter and are normally linked to a company or sponsor.",
      },
      {
        q: "How do I open a business bank account?",
        a: "Banks usually ask for your trade licence, company documents, owners' passport copies and details of your business and source of funds. We help you prepare the file. The bank makes the final decision.",
      },
      {
        q: "What are PRO services?",
        a: "PRO services cover government paperwork: licence applications and renewals, visas, Emirates ID, attestations and approvals. Our PRO team handles these so you do not have to visit each office yourself.",
      },
    ],
  },
  {
    name: "Mainland",
    items: [
      {
        q: "What is a mainland business setup?",
        a: "It is a company licensed by the economic department of an emirate, such as DET in Dubai. It can trade anywhere in the UAE and work with government clients.",
      },
      {
        q: "What do I need for a mainland company?",
        a: "You usually need passport copies, trade name choices, a chosen activity, initial approval, a Memorandum of Association and a registered address. Regulated activities also need approval from the relevant authority.",
      },
      {
        q: "How much does a mainland licence cost?",
        a: "Our mainland packages start from AED 13,999 in Ajman, and AED 14,999 in Dubai and Sharjah. The final price depends on your emirate, activity, office and number of visas. We give you an itemised quote that separates government fees from our service fee.",
      },
      {
        q: "Can I change my business activity later?",
        a: "Yes. You can apply to add or change activities on your licence. Fees apply, and some activities need extra approval or a different type of licence.",
      },
      {
        q: "Do I need a physical office?",
        a: "Most mainland companies need a registered business address, and the type of space depends on your activity. Many free zones accept a shared desk, which costs less.",
      },
      {
        q: "Can a mainland company hire foreign employees?",
        a: "Yes. Your company can sponsor work and residence visas for employees. The number of visas can depend on your office space and activity.",
      },
      {
        q: "Can I open a branch of my existing company?",
        a: "Yes. UAE and foreign companies can apply to open a branch. You will normally need the parent company's documents and a board resolution, and foreign documents usually need attestation.",
      },
    ],
  },
  {
    name: "Free Zone",
    items: [
      {
        q: "How do I set up a free zone company?",
        a: "Choose a zone that allows your activity, pick a package and company name, then submit your documents. After you sign and pay, the free zone authority issues the licence.",
      },
      {
        q: "What are the advantages of a free zone company?",
        a: "You keep 100% ownership, choose from ready-made packages and can often start with a shared desk. Some zones are built around one industry, which puts you close to similar companies.",
      },
      {
        q: "What types of free zones are there?",
        a: "Some are general and accept many activities. Others focus on areas such as trading and logistics, technology, media, finance or healthcare. The right one depends on your activity.",
      },
      {
        q: "Can I get a residence visa through a free zone company?",
        a: "Yes, if your package includes visa eligibility. A no-visa package costs less, but you would need to upgrade it before applying for a visa.",
      },
      {
        q: "Can a free zone company have several visas?",
        a: "Yes. The number depends on the zone, your package and your office space. Tell us how many people you plan to bring so we can suggest the right package.",
      },
      {
        q: "Can I move my free zone company to the mainland or another zone?",
        a: "It depends on the authorities involved. Some allow a transfer or a branch, while in other cases you register a new company and close the old one. We check the options before you decide.",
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

/* ---------------------------------------------------------------- page */

const PHONE = "+971562787553";
const PHONE_LABEL = "+971 56 278 7553";
const WHATSAPP = "https://wa.me/971562787553";

const Page = () => (
  <>
    <div className={`bsp ${poppins.variable}`}>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        type="application/ld+json"
      />
      {/* Without JS: show every FAQ group and answer. */}
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>.bsp [role=tabpanel][hidden]{display:block!important}.bsp .faq-a{grid-template-rows:1fr!important}.bsp .faq-tabs{display:none!important}</style>",
        }}
      />

      {/* Hero */}
      <section aria-label="Introduction" className="hero">
        <div className="hero-bg">
          <img
            alt=""
            fetchPriority="high"
            src="/services/dubai-skyline-hero.jpg"
          />
        </div>
        <div className="hero-inner container">
          <div>
            <p className="hero-kicker">Company Formation Experts</p>
            <h1>
              Business Setup <span className="accent">in Dubai, UAE</span>
            </h1>
            <p className="hero-sub">
              Register your company with one team. We handle the trade licence,
              visas and paperwork, so you can focus on opening your business.
            </p>
            <ul aria-label="Company types we set up" className="hero-types">
              {companyTypes.map((t) => (
                <li key={t}>
                  <Building2 aria-hidden="true" strokeWidth={1.6} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="hero-cta">
              <a className="btn btn-gold" href="#consult">
                Start Your Company
              </a>
              <a className="btn btn-outline" href="#packages">
                View Packages
              </a>
            </div>
          </div>
          <div className="hero-card">
            <h2>Your Company Setup</h2>
            <ul>
              {heroChecklist.map(({ label, note, icon: Icon }) => (
                <li key={label}>
                  <Icon aria-hidden="true" strokeWidth={1.6} />
                  <span>
                    <strong>{label}</strong>
                    {note}
                  </span>
                  <BadgeCheck aria-hidden="true" className="ok" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section aria-labelledby="pkg-h" className="sec grey" id="packages">
        <div className="container">
          <div className="head">
            <h2 id="pkg-h">Business Setup Packages</h2>
            <p>
              Choose an emirate to see starting prices. We adjust each package
              to your activity and number of visas.
            </p>
          </div>
          <PackageTabs groups={packageGroups} whatsapp={WHATSAPP} />
          <p className="price-note">
            *Indicative first-year starting prices. The final price depends on
            your requirements and current government fees. Renewals are quoted
            separately.
          </p>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-h" className="sec" id="services">
        <div className="container">
          <div className="head">
            <h2 id="services-h">Everything You Need To Open Your Company</h2>
            <p>
              One team for the licence, the visas and the paperwork, before and
              after you open.
            </p>
          </div>
          <div className="svc-grid">
            {services.map(({ title, desc, icon: Icon, href }) => (
              <Link key={title} className="svc-card" href={href}>
                <Icon aria-hidden="true" strokeWidth={1.3} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="why-h" className="why">
        <div className="container why-split">
          <div className="why-photo">
            <img
              alt="Burj Khalifa and Downtown Dubai"
              loading="lazy"
              src="/locations/uae.webp"
            />
          </div>
          <div>
            <div className="why-head">
              <h2 id="why-h">Why Start A Business In The UAE?</h2>
              <p>
                Low tax, full ownership and a base between Europe, Asia and
                Africa. Here is what that means for you as an owner.
              </p>
            </div>
            <div className="why-grid">
              {benefits.map(({ figure, title, desc, icon: Icon }) => (
                <article key={title}>
                  <Icon aria-hidden="true" strokeWidth={1.4} />
                  <h3>
                    <span>{figure}</span> {title}
                  </h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
            <div className="why-cta">
              <a className="btn btn-gold" href="#consult">
                Talk To An Advisor
              </a>
              <p>
                Not sure which benefits apply to you? We will check for free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps-h" className="sec grey">
        <div className="container">
          <div className="head">
            <h2 id="steps-h">How To Start Your Company In 5 Steps</h2>
            <p>You make the decisions. We take care of the process.</p>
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
              <img alt="" loading="lazy" src="/services/consultation.webp" />
              <span className="cap">Start Your Company With Dimondra</span>
              <span aria-hidden="true" className="go">
                <ArrowRight />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section aria-labelledby="guides-h" className="sec" id="guides">
        <div className="container">
          <div className="head">
            <h2 id="guides-h">Business Setup Guides</h2>
            <p>Short, practical reads to help you plan before you start.</p>
          </div>
          <GuideCards guides={guides} />
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="sec grey">
        <div className="container">
          <div className="head">
            <h2 id="faq-h">Business Setup Questions</h2>
            <p>
              Can&apos;t find your answer? <Link href="/contact">Ask us</Link>.
            </p>
          </div>
          <FaqTabs groups={faqGroups} />
        </div>
      </section>

      {/* Consultation */}
      <section aria-labelledby="con-h" className="sec" id="consult">
        <div className="container consult-grid">
          <div className="consult-text">
            <h2 id="con-h">Ready To Start Your Business In The UAE?</h2>
            <p>
              Share a few details and we will suggest the right licence,
              location and visa plan for you.
            </p>
            <div className="promise">
              <div>
                <BadgeCheck aria-hidden="true" strokeWidth={1.5} />
                <h3>Free Consultation</h3>
                <p>A no-obligation call to understand your business idea.</p>
              </div>
              <div>
                <ShieldCheck aria-hidden="true" strokeWidth={1.5} />
                <h3>Clear Quote</h3>
                <p>
                  Government fees and service fees listed separately, so you
                  know what you are paying for.
                </p>
              </div>
            </div>
            <a className="call-link" href={`tel:${PHONE}`}>
              <Phone aria-hidden="true" /> {PHONE_LABEL}
            </a>
          </div>
          <LeadForm />
        </div>
      </section>
    </div>
    {/* Outside .bsp, so this page's styles do not change the shared popup */}
    <TimedPopup />
  </>
);

export default Page;
