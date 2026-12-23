// Single source of truth for URLs used by the sitemap, robots.txt and JSON-LD.
//
// All routes are lowercase. Production runs on a case-sensitive filesystem,
// so a link must match the folder name exactly; old capitalised URLs
// (/About, /Services/...) are 301-redirected by middleware.ts.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://dimondra.com"
).replace(/\/+$/, "");

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`.replace(
    /(?<!:)\/+$/,
    "",
  ) || SITE_URL;

export const ORG = {
  name: "Dimondra",
  /** Exactly as on the UAE trade licence (Meta business verification checks it). */
  legalName: "Dimondra Business Management FZE",
  licenceAddress:
    "Business Centre, Sharjah Publishing City Free Zone, Sharjah, United Arab Emirates",
  description:
    "Dimondra offers HR outsourcing, staffing, PRO services, Employer of Record, IT and business support across the UAE, Saudi Arabia, India and Egypt.",
  logo: "/Logo/LogoIcon.png",
  email: "Connect@dimondra.com",
  phone: "+971562787553",
  areaServed: ["AE", "SA", "IN", "EG"],
  sameAs: [
    "https://www.linkedin.com/company/dimondra/",
    "https://www.instagram.com/dimondraco/",
    "https://www.facebook.com/share/19RRBYggDZ/?mibextid=wwXIfr",
  ],
};

export type SeoPage = {
  path: string;
  name: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
};

/** Every public, indexable page (blog posts are added dynamically). */
export const PAGES: SeoPage[] = [
  { path: "/", name: "Home", priority: 1, changeFrequency: "weekly" },
  {
    path: "/about",
    name: "About Us",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/contact",
    name: "Contact Us",
    priority: 0.8,
    changeFrequency: "yearly",
  },
  { path: "/blogs", name: "Blogs", priority: 0.7, changeFrequency: "daily" },

  // HR Services
  {
    path: "/services/hr-services/staffing-solution",
    name: "Staffing Solutions",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/services/hr-services/hr-operations",
    name: "HR Operations",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/services/hr-services/virtual-admin-support",
    name: "Virtual Admin Support",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/services/hr-services/pro-services",
    name: "PRO & Government Services",
    priority: 0.9,
    changeFrequency: "monthly",
  },

  // Organization Consulting
  {
    path: "/services/organization-consulting/organisational-planning",
    name: "Organizational Planning",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/services/organization-consulting/talent-management",
    name: "Talent Management",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/services/organization-consulting/business-management",
    name: "Business Management",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/services/organization-consulting/legal-management",
    name: "Legal Management",
    priority: 0.7,
    changeFrequency: "monthly",
  },

  // Career Development
  {
    path: "/services/career-development/hr",
    name: "HR Certifications",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/services/career-development/hr/aphri",
    name: "aPHRi Certification",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    path: "/services/career-development/hr/phri",
    name: "PHRi Certification",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    path: "/services/career-development/hr/sphri",
    name: "SPHRi Certification",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    path: "/services/career-development/hr/gphr",
    name: "GPHR Certification",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    path: "/services/career-development/hr/hrci",
    name: "About HRCI",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/services/career-development/hr/faqs",
    name: "HR Certification FAQs",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/services/career-development/career-advisory",
    name: "Career Advisory",
    priority: 0.7,
    changeFrequency: "monthly",
  },

  // Business Services
  {
    path: "/services/business-services/call-center",
    name: "Call Center Support",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/services/business-services/facility-management",
    name: "Facility Management",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/services/business-services/it-support",
    name: "IT Support",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/services/business-services/digital-marketing",
    name: "Digital Services",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/services/business-services/business-formation",
    name: "Business Formation",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/services/business-services/guides/mainland-vs-free-zone-vs-offshore",
    name: "Mainland vs Free Zone vs Offshore",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    path: "/services/business-services/guides/business-setup-cost-uae",
    name: "Business Setup Cost in the UAE",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    path: "/services/business-services/guides/documents-to-open-a-company-uae",
    name: "Documents to Open a Company in the UAE",
    priority: 0.6,
    changeFrequency: "monthly",
  },

  // Locations
  {
    path: "/locations/uae",
    name: "UAE",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/locations/ksa",
    name: "Saudi Arabia (KSA)",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/locations/india",
    name: "India",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/locations/egypt",
    name: "Egypt",
    priority: 0.7,
    changeFrequency: "monthly",
  },
];

/**
 * The pages we'd most like Google to show as sitelinks, in order.
 * Google picks sitelinks itself; marking up the main navigation and linking
 * to these pages consistently from the header/footer is what influences it.
 */
export const KEY_PAGES = [
  "/about",
  "/services/hr-services/staffing-solution",
  "/services/hr-services/pro-services",
  "/services/hr-services/hr-operations",
  "/services/business-services/call-center",
  "/services/career-development/hr",
  "/locations/uae",
  "/blogs",
  "/contact",
];

export const pageByPath = (path: string) => PAGES.find((p) => p.path === path);

/** Same slug rule the blog detail page uses to match a post. */
/** URL slug of a post: the custom one from the admin form, else made from the title. */
export const postSlug = (post: { slug?: unknown; title?: unknown }) =>
  blogSlug(String(post.slug || post.title || ""));

export const blogSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/—/g, "-")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
