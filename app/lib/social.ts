/**
 * WellRanked Social: all public copy, plans and scope in one place so the
 * page, the comparison table and the FAQ schema can't drift apart.
 * Prices and scope come from the WellRanked Social implementation brief
 * (22 Dec 2026) and still need owner sign-off before going live.
 */

export const SOCIAL_PATH = "/social-media-management";

/** Audit links carry the interest so the booking flow can attribute it. */
export const socialAuditHref = (plan?: SocialPlan["id"]) =>
  `/growth-audit?service_interest=social_media${plan ? `&plan_interest=${plan}` : ""}`;

export const existingClientHref = "/contact?existing_client=true&service_interest=social_media";

export type SocialPlan = {
  id: "essential" | "growth" | "accelerator";
  name: string;
  shortName: string;
  tagline: string;
  price: string;
  addOnPrice: string;
  recommended: boolean;
  scope: string;
  description: string;
  features: string[];
};

export const socialPlans: SocialPlan[] = [
  {
    id: "essential",
    name: "Social Essential",
    shortName: "Essential",
    tagline: "Build your online presence",
    price: "£245",
    addOnPrice: "£225",
    recommended: false,
    scope: "2 platforms • 12 original pieces/month",
    description:
      "Consistent, professional content that keeps your business visible on the platforms that matter most.",
    features: [
      "2 agreed platforms",
      "12 original pieces a month",
      "4 short videos",
      "4 carousels",
      "4 graphics",
      "Captions and content calendar",
      "Profile optimisation",
      "Scheduling and publishing",
      "Monthly performance summary",
    ],
  },
  {
    id: "growth",
    name: "Social Growth",
    shortName: "Growth",
    tagline: "Turn visibility into opportunity",
    price: "£395",
    addOnPrice: "£365",
    recommended: true,
    scope: "3 platforms • 20 original pieces/month",
    description:
      "More video, more reach and content built to turn attention into enquiries, with engagement handled for you.",
    features: [
      "3 agreed platforms",
      "20 original pieces a month",
      "12 short videos",
      "8 graphics or carousels",
      "Video scripts",
      "Competitor research",
      "Promotional content",
      "Community engagement within an agreed scope",
      "Monthly analytics",
    ],
  },
  {
    id: "accelerator",
    name: "Social Accelerator",
    shortName: "Accelerator",
    tagline: "Build authority across platforms",
    price: "£745",
    addOnPrice: "£695",
    recommended: false,
    scope: "4 platforms • Growth + YouTube",
    description:
      "Everything in Growth, plus long-form YouTube video to build authority and trust at a deeper level.",
    features: [
      "Everything in Social Growth",
      "4 agreed platforms, including YouTube",
      "4 edited long-form videos (30–60 min)",
      "4 extracted Shorts",
      "Thumbnails, titles and descriptions",
      "Monthly strategy review",
    ],
  },
];

export const socialPricingNote =
  "Original content is repurposed across agreed channels. You supply footage and approve content before it goes live. Paid ads, filming and extra production are separate unless agreed.";

export type SocialComparisonRow = {
  label: string;
  values: [string, string, string];
};

export const socialComparison: SocialComparisonRow[] = [
  { label: "Agreed platforms", values: ["2", "3", "4"] },
  { label: "Core original pieces", values: ["12", "20", "20"] },
  { label: "Short-form videos (core)", values: ["4", "12", "12"] },
  { label: "Carousels / graphics", values: ["8", "8", "8"] },
  { label: "Calendar, captions, publishing", values: ["Included", "Included", "Included"] },
  { label: "Video scripts / engagement", values: ["Not included", "Agreed scope", "Agreed scope"] },
  { label: "Long-form YouTube videos", values: ["—", "—", "4"] },
  { label: "Additional extracted Shorts", values: ["—", "—", "4"] },
  { label: "Monthly reporting", values: ["Summary", "Analytics", "Strategy review"] },
  { label: "Standalone monthly price", values: ["£245", "£395", "£745"] },
  { label: "Existing-client add-on", values: ["£225", "£365", "£695"] },
];

export const socialFaqs = [
  {
    question: "Do I need to create the content myself?",
    answer:
      "No. We plan, design, edit and prepare your content. You provide usable footage or photos where needed and approve the content before publishing.",
  },
  {
    question: "Which platforms should I use?",
    answer:
      "We recommend the right channels for your business and audience. Plans include two, three or four agreed platforms.",
  },
  {
    question: "Can you guarantee more customers?",
    answer:
      "No one can guarantee sales from organic social media. We focus on consistent visibility, relevant content, clear calls to action and measurable opportunities.",
  },
  {
    question: "Will you reply to messages and comments?",
    answer:
      "Growth and Accelerator include community engagement within an agreed scope. Complex, sensitive or sales-related conversations may be referred to your team.",
  },
  {
    question: "Is advertising included?",
    answer:
      "No. Paid advertising management and media spend are separate; we can discuss an integrated marketing plan during your audit.",
  },
  {
    question: "Can I add this to my existing package?",
    answer:
      "Yes. Existing WellRanked clients can add Social at preferential rates, depending on their chosen plan.",
  },
  {
    question: "What if I am unsure which plan is best?",
    answer:
      "Book a free Growth Audit. We'll learn about your business and recommend a plan that fits your objectives and budget.",
  },
];
