export const contact = {
  email: "hello@wellranked.co.uk",
  phoneDisplay: "020 4634 5657",
  phoneHref: "tel:+442046345657",
  addressLines: ["235 Tonge Moor Road", "Bolton, Greater Manchester", "BL2 2HR, England"],
  addressInline: "235 Tonge Moor Road, Bolton, Greater Manchester, BL2 2HR, England",
};

export const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/wellranked-marketing-agency/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/wellrankedmarketing/",
  },
];

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

/** Grouped under the "Services" menu in the header. */
export const serviceNav: NavLink[] = [
  {
    label: "All services",
    href: "/services-section",
    description: "Websites, SEO, reviews, content and ads, run as one team.",
  },
  {
    label: "Growth packages",
    href: "/package-section",
    description: "Simple monthly plans from Essential to Accelerator.",
  },
  {
    label: "Social Media Management",
    href: "/social-media-management",
    description: "Content, video and publishing from £245/month.",
  },
  // GROWTH-SUPPORT-DISABLED: uncomment to show Growth Support in the Services menu again.
  // {
  //   label: "Growth Support",
  //   href: "/growth-support",
  //   description: "Customer messages, bookings and follow-up, handled.",
  // },
  {
    label: "Industries",
    href: "/industries",
    description: "How we help trades, clinics and professional firms.",
  },
];

export const primaryNav: NavLink[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Why WellRanked", href: "/why-wellranked" },
  { label: "Insights", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "All services", href: "/services-section" },
      { label: "Growth packages", href: "/package-section" },
      { label: "Social Media Management", href: "/social-media-management" },
      // GROWTH-SUPPORT-DISABLED: uncomment to show the footer link again.
      // { label: "Growth Support", href: "/growth-support" },
      { label: "Industries", href: "/industries" },
      { label: "Free Growth Audit", href: "/growth-audit" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Why WellRanked", href: "/why-wellranked" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/blog" },
      { label: "Privacy & cookies", href: "/privacy-policy" },
    ],
  },
];
