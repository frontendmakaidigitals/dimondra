/** Business setup page URL, used by the homepage and guides. Update this if the page moves. */
export const SETUP_PAGE = "/services/business-services/business-formation";

export interface Guide {
  slug: string;
  title: string;
  /** Shorter title for Google (under 60 characters with the brand), when `title` is too long. */
  metaTitle?: string;
  excerpt: string;
  image: string;
  sections: { heading: string; text?: string[]; list?: string[] }[];
}

export const guideHref = (slug: string) =>
  `/services/business-services/guides/${slug}`;

export const guides: Guide[] = [
  {
    slug: "mainland-vs-free-zone-vs-offshore",
    title: "Mainland, Free Zone or Offshore: Which One Suits Your Business?",
    metaTitle: "Mainland vs Free Zone vs Offshore in the UAE",
    excerpt:
      "The three ways to set up in the UAE, who each one suits and the question to ask before you choose.",
    image: "/services/business.webp",
    sections: [
      {
        heading: "Start with your customers",
        text: [
          "Most people begin by comparing prices. A better first question is: who will pay you? If your customers are shops, homes or companies across the UAE, you will probably need a mainland licence. If they are mostly online or abroad, a free zone is often enough.",
        ],
      },
      {
        heading: "Mainland",
        text: [
          "A mainland company is licensed by the economic department of its emirate. It can trade across the UAE and bid for government work. Most activities allow 100% foreign ownership, although a few strategic ones have extra rules.",
          "You will normally need a registered business address, and the size of your office can affect how many visas you can apply for.",
        ],
      },
      {
        heading: "Free zone",
        text: [
          "A free zone has its own authority, its own list of activities and its own packages. You keep full ownership, and many zones offer a shared desk instead of a private office. This keeps the first-year cost down.",
          "The main limit is selling on the mainland. Depending on your activity and emirate, you may need a permit, a branch or a distributor.",
        ],
      },
      {
        heading: "Offshore",
        text: [
          "An offshore company is mainly used to hold shares, property or other assets, or for international structures. It does not give you a UAE residence visa and it cannot trade inside the UAE.",
        ],
      },
      {
        heading: "A quick way to decide",
        list: [
          "Choose mainland if you will serve customers across the UAE.",
          "Choose a free zone if you work online, export or want a lighter start.",
          "Choose offshore if you only need to hold assets or shares.",
        ],
      },
    ],
  },
  {
    slug: "business-setup-cost-uae",
    title: "What Makes Up The Cost Of Starting A Company In The UAE?",
    metaTitle: "Cost of Starting a Company in the UAE",
    excerpt:
      "Why two quotes for the same company can look so different, and what to check before you pay.",
    image: "/services/financial-services.webp",
    sections: [
      {
        heading: "The licence is only one part",
        text: [
          "Adverts usually show the price of the licence alone. Your real first-year cost also depends on where you register, what your business does, how many visas you need and what kind of office you use.",
        ],
      },
      {
        heading: "Four things that change the price",
        list: [
          "Location: every emirate and free zone sets its own fees.",
          "Activity: regulated fields such as health, food and education need extra approvals.",
          "Visas: each person adds visa, medical test and Emirates ID fees.",
          "Office: a shared desk costs less than a private office or shop.",
        ],
      },
      {
        heading: "Questions to ask about any quote",
        list: [
          "Which government fees are included, and which are not?",
          "What will the renewal cost next year?",
          "Is the visa price complete, including the medical test and Emirates ID?",
          "Is an office or registered address included, and for how long?",
          "Is there a separate charge for bank account support?",
        ],
      },
      {
        heading: "Plan for the second year",
        text: [
          "Some packages are discounted for the first year only. Ask for the renewal price in writing. Also set aside money for accounting and corporate tax registration, because these continue after the company opens.",
        ],
      },
    ],
  },
  {
    slug: "documents-to-open-a-company-uae",
    title: "Documents You Need To Open A Company In The UAE",
    excerpt:
      "A simple checklist for owners, companies and bank accounts, so your application is not delayed.",
    image: "/services/legal-management.webp",
    sections: [
      {
        heading: "For each owner",
        list: [
          "A clear passport copy with enough validity left",
          "A recent passport-style photo",
          "Visa or entry stamp copy and Emirates ID, if you have them",
          "Home address, phone number and email",
        ],
      },
      {
        heading: "For the company",
        list: [
          "Two or three trade name choices",
          "A short description of what the business will do",
          "Names and shares of each owner, and who will be the manager",
          "An office lease or desk agreement, where one is required",
        ],
      },
      {
        heading: "If another company will be the owner",
        text: [
          "You will usually need its registration certificate, its constitutional documents and a board resolution approving the new company. Documents from outside the UAE often have to be attested and translated into Arabic, so start on these early.",
        ],
      },
      {
        heading: "For the bank account",
        text: [
          "Banks do their own checks after the licence is issued. Be ready to show a business plan, proof of where your money comes from, and details of your expected customers and suppliers. The final decision is always the bank's.",
        ],
      },
      {
        heading: "Avoid the common delays",
        text: [
          "Applications often slow down because of unclear scans, names that do not match the passport, or an activity that does not describe the real business. Check these three before you submit. The exact list also varies by authority.",
        ],
      },
    ],
  },
];
