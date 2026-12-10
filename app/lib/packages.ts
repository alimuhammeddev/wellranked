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
  highlights: string[];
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
      "A professional website and online foundation for businesses that need to look credible and be easier to contact.",
    description:
      "For businesses that need a credible website and online foundation without managing everything themselves.",
    highlights: [
      "Professional website",
      "Website management",
      "Local SEO",
      "Google Business Profile",
      "Business & CRM automation",
    ],
    features: [
      "Custom Website",
      "Hosting & Maintenance",
      "AI Website Assistant",
      "Local SEO",
      "Unlimited Website Updates",
      "Google Business Profile Setup",
      "Review Monitoring",
      "Business & CRM automation",
      "Monthly Performance Report",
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
      "Our most popular package. Your outsourced marketing department for website, SEO, Google profile, reviews, graphics and social content.",
    description:
      "Our most popular package for businesses that want their website, Google visibility, reviews, graphics and social content handled properly every month.",
    highlights: [
      "Everything in Essential",
      "Advanced SEO",
      "Review growth campaigns",
      "Unlimited business graphics",
      "2 social posts per week",
      "Monthly growth call",
    ],
    features: [
      "Everything in Essential",
      "Local SEO",
      "Advanced SEO",
      "Google Profile Management",
      "Review Growth Campaigns",
      "Video Edit (2 Reels a month)",
      "Creative Consultancy",
      "Unlimited Business Graphics",
      "2 Social Posts Per Week",
      "Monthly Competitor Report",
      "Seasonal Campaigns",
      "Monthly Growth Call",
      "Business & CRM automation",
      "Marketing Concierge Support",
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
      "For businesses ready to actively generate more enquiries through ads, email campaigns, landing pages and lead follow-up systems.",
    description:
      "Generate more enquiries through paid campaigns, email marketing and stronger conversion systems.",
    highlights: [
      "Everything in Growth Partner",
      "Meta & Google Ads management",
      "Email marketing",
      "3 social posts per week",
      "Lead response support",
      "Landing page optimisation",
    ],
    features: [
      "Everything in Growth Partner",
      "Google Ads Management",
      "Local SEO",
      "Advanced SEO",
      "Meta Ads Management",
      "Video Edit (4 Reels a month)",
      "3 Social Posts Per Week",
      "Creative Consultancy",
      "Business Consultancy",
      "Email Marketing",
      "Lead Response Support",
      "Customer Reactivation Campaigns",
      "Missed Call Text-Back",
      "Business & CRM automation",
      "Landing Page Optimisation",
    ],
  },
];

export type ComparisonRow = {
  feature: string;
  essential: boolean;
  growth: boolean;
  accelerator: boolean;
};

export const comparisonGroups: { title: string; rows: ComparisonRow[] }[] = [
  {
    title: "Website & foundations",
    rows: [
      { feature: "Business & CRM automation", essential: true, growth: true, accelerator: true },
      { feature: "Custom Website", essential: true, growth: true, accelerator: true },
      { feature: "Hosting & Maintenance", essential: true, growth: true, accelerator: true },
      { feature: "AI Website Assistant", essential: true, growth: true, accelerator: true },
      { feature: "Unlimited Website Updates", essential: true, growth: true, accelerator: true },
    ],
  },
  {
    title: "Search & reputation",
    rows: [
      { feature: "Google Profile Setup", essential: true, growth: true, accelerator: true },
      { feature: "Review Monitoring", essential: true, growth: true, accelerator: true },
      { feature: "Local SEO", essential: true, growth: true, accelerator: true },
      { feature: "Advanced SEO", essential: false, growth: true, accelerator: true },
      { feature: "Google Profile Management", essential: false, growth: true, accelerator: true },
      { feature: "Review Growth Campaigns", essential: false, growth: true, accelerator: true },
    ],
  },
  {
    title: "Content & creative",
    rows: [
      { feature: "Video Edit (2 Reels a month)", essential: false, growth: true, accelerator: false },
      { feature: "Video Edit (4 Reels a month)", essential: false, growth: false, accelerator: true },
      { feature: "Creative Consultancy", essential: false, growth: true, accelerator: true },
      { feature: "Unlimited Business Graphics", essential: false, growth: true, accelerator: true },
      { feature: "2 Social Posts Per Week", essential: false, growth: true, accelerator: false },
      { feature: "3 Social Posts Per Week", essential: false, growth: false, accelerator: true },
      { feature: "Seasonal Campaigns", essential: false, growth: true, accelerator: true },
    ],
  },
  {
    title: "Strategy & support",
    rows: [
      { feature: "Business Consultancy", essential: false, growth: false, accelerator: true },
      { feature: "Monthly Competitor Report", essential: false, growth: true, accelerator: true },
      { feature: "Monthly Growth Call", essential: false, growth: true, accelerator: true },
      { feature: "Marketing Concierge Support", essential: false, growth: true, accelerator: true },
    ],
  },
  {
    title: "Lead generation",
    rows: [
      { feature: "Email Marketing", essential: false, growth: false, accelerator: true },
      { feature: "Meta & Google Ads Management", essential: false, growth: false, accelerator: true },
      { feature: "Lead Response Support", essential: false, growth: false, accelerator: true },
      { feature: "Customer Reactivation Campaigns", essential: false, growth: false, accelerator: true },
      { feature: "Missed Call Text-Back Setup", essential: false, growth: false, accelerator: true },
      { feature: "Landing Page Optimisation", essential: false, growth: false, accelerator: true },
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
