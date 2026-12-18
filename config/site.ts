export type SiteConfig = {
  name: string;
  description: string;
  navItems: NavItem[];
  links: {
    github: string;
    twitter: string;
    docs: string;
    discord: string;
    sponsor: string;
  };
};

type NavItem =
  | {
      label: string;
      href: string;
    }
  | {
      label: string;
      services: {
        label: string;
        submenu: {
          label: string;
          link: string;
        }[];
      }[];
    }
  | {
      label: string;
      locations: {
        label: string;
        img: string;
        link: string;
      }[];
    };

export const siteConfig = {
  name: "Dimondra",
  description:
    "Dimondra offers HR outsourcing, staffing, PRO services, Employer of Record, IT and business support across the UAE, Saudi Arabia, India and Egypt.",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Services",
      services: [
        {
          label: "HR Services",
          submenu: [
            {
              label: "Staffing Solution",
              link: "/services/hr-services/staffing-solution",
            },
            {
              label: "HR Operations",
              link: "/services/hr-services/hr-operations",
            },
            {
              label: "Virtual Admin Support",
              link: "/services/hr-services/virtual-admin-support",
            },
            {
              label: "PRO & Government Services",
              link: "/services/hr-services/pro-services",
            },
          ],
        },
        {
          label: "Organization Consulting",
          submenu: [
            {
              label: " Organizational Planning",
              link: "/services/organization-consulting/organisational-planning",
            },
            {
              label: "Talent Management",
              link: "/services/organization-consulting/talent-management",
            },
            {
              label: "Business Management",
              link: "/services/organization-consulting/business-management",
            },
            {
              label: "Legal Management",
              link: "/services/organization-consulting/legal-management",
            },
          ],
        },
        {
          label: "Career Development",
          submenu: [
            {
              label: "HR Certifications (aPHRi, PHRi...)",
              link: "/services/career-development/hr",
            },
            {
              label: "Career Advisory ",
              link: "/services/career-development/career-advisory",
            },
          ],
        },
        {
          label: "Business Services",
          submenu: [
            {
              label: "Business Formation",
              link: "/services/business-services/business-formation",
            },
            {
              label: "Call Center Support",
              link: "/services/business-services/call-center",
            },
            {
              label: "Facility Management",
              link: "/services/business-services/facility-management",
            },
            {
              label: "IT Support",
              link: "/services/business-services/it-support",
            },
          ],
        },
      ],
    },
    {
      label: "Blogs",
      href: "/blogs",
    },
    {
      label: "Locations",
      locations: [
        { label: " KSA", link: "/locations/ksa", img: "/locations/ksa.webp" },
        { label: "UAE", link: "/locations/uae", img: "/locations/uae.webp" },
        {
          label: " India",
          link: "/locations/india",
          img: "/locations/red-fort.webp",
        },
        {
          label: " Egypt",
          link: "/locations/egypt",
          img: "/locations/egypt.webp",
        },
      ],
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ],
  links: {
    github: "https://github.com/heroui-inc/heroui",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};
