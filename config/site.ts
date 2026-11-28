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
  description: "Make beautiful websites regardless of your design experience.",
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
              link: "/services/HR-Services/Staffing-Solution",
            },
            {
              label: "HR Operations",
              link: "/services/HR-Services/Hr-Operations",
            },
            {
              label: "Virtual Admin Support",
              link: "/services/HR-Services/Virtual-Admin-Support",
            },
            {
              label: "PRO & Government Services",
              link: "/services/HR-Services/PRO-Services",
            },
          ],
        },
        {
          label: "Organization Consulting",
          submenu: [
            {
              label: " Organizational Planning",
              link: "/services/Organization-Consulting/Organisational-planning",
            },
            {
              label: "Talent Management",
              link: "/services/Organization-Consulting/Talent-Management",
            },
            {
              label: "Business Management",
              link: "/services/Organization-Consulting/Business-Management",
            },
            {
              label: "Legal Management",
              link: "/services/Organization-Consulting/Legal-Management",
            },
          ],
        },
        {
          label: "Career Development",
          submenu: [
            {
              label: "HR Certifications (aPHRi, PHRi...)",
              link: "/services/Career-Development/Hr",
            },
            {
              label: "Career Advisory ",
              link: "/services/Career-Development/Career-advisory",
            },
          ],
        },
        {
          label: "Business Services",
          submenu: [
            {
              label: "Call Center Support",
              link: "/services/Business-Services/Call-Center",
            },
            {
              label: "Facility Management",
              link: "/services/Business-Services/Facility-Management",
            },
            {
              label: "IT Support",
              link: "/services/Business-Services/It-Support",
            },
            {
              label: "Digital Services",
              link: "/services/Business-Services/Digital-Marketing",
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
