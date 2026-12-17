export type GrowthPackage = {
  id: "essential" | "growth" | "accelerator";
  name: string;
  shortName: string;
  tagline: string;
  price: string;
  featured: boolean;
  bestFor: string;
  summary: string;
  description: string;
  features: string[];
};

export const growthPackages: GrowthPackage[] = [
  {
    id: "essential",
    name: "WellRanked Essential",
    shortName: "Essential",
    tagline: "Professional Online Presence",
    price: "£245",
    featured: false,
    bestFor: "Sole traders, new businesses & small firms",
    summary:
      "A professionally designed website and online foundation for businesses that need to look credible and be easier to find.",
    description:
      "For businesses that need a credible website and Google foundation without managing everything themselves.",
    features: [
      "Professionally designed website",
      "Mobile-friendly website design",
      "Ongoing website management",
      "Foundational Google visibility",
      "Google Business Profile setup",
      "Customer review management",
      "Ongoing technical support",
    ],
  },
  {
    id: "growth",
    name: "Growth Partner",
    shortName: "Growth Partner",
    tagline: "Your Outsourced Marketing Department",
    price: "£545",
    featured: true,
    bestFor: "Busy business owners",
    summary:
      "Our most popular package. Advanced SEO, AI search visibility, enquiry and booking integration, automations and lead generation, guided by a monthly strategy call.",
    description:
      "Our most popular package for businesses that want stronger search visibility, smoother enquiries and a clear monthly growth plan.",
    features: [
      "Everything included in the Essential",
      "Advanced SEO and visibility",
      "AI search visibility optimisation",
      "Website enquiry and booking integration",
      "Business and CRM automations",
      "Lead generation strategies",
      "Local competitor research and analysis",
      "Monthly growth strategy consultation",
      "Automatic web development updates",
    ],
  },
  {
    id: "accelerator",
    name: "Accelerator",
    shortName: "Accelerator",
    tagline: "More Visibility. More Leads. More Growth.",
    price: "£845",
    featured: false,
    bestFor: "Businesses ready to scale",
    summary:
      "For businesses ready to actively generate more leads through Google and Meta ads, email and SMS campaigns, landing pages and retargeting.",
    description:
      "Generate more leads through paid advertising, email and SMS campaigns, dedicated landing pages and retargeting.",
    features: [
      "Everything included in the Growth Partner",
      "Google Ads management",
      "Meta (Facebook and Instagram) Ads management",
      "Email marketing campaigns",
      "SMS marketing campaigns",
      "Dedicated campaign landing pages",
      "Customer retargeting campaigns",
      "Creative marketing consultations",
      "Product and service campaign support",
      "Priority technical and marketing support",
    ],
  },
];

export type ComparisonRow = {
  feature: string;
  essential: boolean;
  growth: boolean;
  accelerator: boolean;
};

const all = { essential: true, growth: true, accelerator: true };
const growthUp = { essential: false, growth: true, accelerator: true };
const acceleratorOnly = { essential: false, growth: false, accelerator: true };

export const comparisonGroups: { title: string; rows: ComparisonRow[] }[] = [
  {
    title: "Website & foundations",
    rows: [
      { feature: "Professionally designed website", ...all },
      { feature: "Mobile-friendly website design", ...all },
      { feature: "Ongoing website management", ...all },
      { feature: "Ongoing technical support", ...all },
      { feature: "Website enquiry and booking integration", ...growthUp },
      { feature: "Automatic web development updates", ...growthUp },
      { feature: "Dedicated campaign landing pages", ...acceleratorOnly },
    ],
  },
  {
    title: "Search & reputation",
    rows: [
      { feature: "Foundational Google visibility", ...all },
      { feature: "Google Business Profile setup", ...all },
      { feature: "Customer review management", ...all },
      { feature: "Advanced SEO and visibility", ...growthUp },
      { feature: "AI search visibility optimisation", ...growthUp },
      { feature: "Local competitor research and analysis", ...growthUp },
    ],
  },
  {
    title: "Lead generation & automation",
    rows: [
      { feature: "Business and CRM automations", ...growthUp },
      { feature: "Lead generation strategies", ...growthUp },
      { feature: "Google Ads management", ...acceleratorOnly },
      { feature: "Meta (Facebook and Instagram) Ads management", ...acceleratorOnly },
      { feature: "Email marketing campaigns", ...acceleratorOnly },
      { feature: "SMS marketing campaigns", ...acceleratorOnly },
      { feature: "Customer retargeting campaigns", ...acceleratorOnly },
    ],
  },
  {
    title: "Strategy & support",
    rows: [
      { feature: "Monthly growth strategy consultation", ...growthUp },
      { feature: "Creative marketing consultations", ...acceleratorOnly },
      { feature: "Product and service campaign support", ...acceleratorOnly },
      { feature: "Priority technical and marketing support", ...acceleratorOnly },
    ],
  },
];

export type SupportPlan = {
  name: string;
  tagline: string;
  price: string;
  featured: boolean;
  bestFor: string;
  description: string;
  features: string[];
};

export const supportPlans: SupportPlan[] = [
  {
    name: "Growth Support START",
    tagline: "Stay responsive as you grow.",
    price: "£295",
    featured: false,
    bestFor: "Growing businesses",
    description:
      "A simple support package that helps you stay organised and responsive as customer enquiries increase.",
    features: [
      "Up to 300 customer conversations per month",
      "One supported messaging channel",
      "Approved customer replies",
      "Basic lead or order capture",
      "Enquiry organisation and follow-up",
      "Daily weekday summary",
      "Business & CRM automation",
      "Help your business stay active and credible",
    ],
  },
  {
    name: "Growth Support PLUS",
    tagline: "More capacity, more channels, less admin.",
    price: "£495",
    featured: true,
    bestFor: "Busy businesses",
    description:
      "Ideal for businesses receiving regular enquiries that need more support across multiple communication channels.",
    features: [
      "Up to 800 customer conversations per month",
      "Up to two supported channels",
      "Lead qualification or structured order capture",
      "Booking or collection coordination",
      "Shared enquiry tracker",
      "Daily summary and weekly overview",
      "Business & CRM automation",
      "Help your business stay active and credible",
    ],
  },
  {
    name: "Growth Support PRO",
    tagline: "A more dedicated support function for high demand.",
    price: "£795",
    featured: false,
    bestFor: "High-volume businesses",
    description:
      "Designed for businesses that need a dedicated customer support function with structured workflows.",
    features: [
      "Up to 1,500 customer conversations per month",
      "Up to three supported channels",
      "Custom support playbook",
      "Pipeline, order or booking management",
      "Weekly insights and priority coordination",
      "Additional volume available",
      "Business & CRM automation",
      "Support higher posting frequency and advertising",
    ],
  },
];
