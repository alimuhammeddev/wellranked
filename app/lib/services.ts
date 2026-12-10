import type { LucideIcon } from "lucide-react";
import {
  Bot,
  BriefcaseBusiness,
  Globe,
  Mail,
  MapPinned,
  Megaphone,
  Palette,
  Search,
  Star,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  /** Short label used in compact lists. */
  label: string;
  /** Copy used on the homepage showcase. */
  summary: string;
  /** Copy used on the services page. */
  description: string;
  cta: string;
  href: string;
  icon: LucideIcon;
  image?: { src: string; alt: string };
  tags: string[];
};

export const services: Service[] = [
  {
    id: "website",
    title: "Website Design & Management",
    label: "Websites",
    summary:
      "A custom, mobile-friendly website built to showcase your services, attract visitors, and turn them into enquiries. We keep it secure and up to date.",
    description:
      "Professional websites that build trust, explain your services clearly and turn visitors into enquiries. We also provide ongoing updates, maintenance and improvements.",
    cta: "Improve My Website",
    href: "/growth-audit",
    icon: Globe,
    image: {
      src: "/images/websitebuild.PNG",
      alt: "Website design layouts, wireframes and brand palette pinned to a studio wall",
    },
    tags: ["Custom design", "Hosting", "Unlimited updates"],
  },
  {
    id: "local-seo",
    title: "Local SEO & Google Visibility",
    label: "Local SEO",
    summary:
      "Help nearby customers find you with local keyword targeting, stronger search visibility, and ongoing tracking of your rankings and results.",
    description:
      "Improve your visibility in local search results with technical optimisation, service pages, citations and local SEO strategies that help customers find you.",
    cta: "Get My Free SEO Audit",
    href: "/growth-audit",
    icon: Search,
    image: {
      src: "/images/seo.PNG",
      alt: "Local SEO dashboard showing map visibility and search rankings",
    },
    tags: ["Technical SEO", "Service pages", "Citations"],
  },
  {
    id: "google-business-profile",
    title: "Google Business Profile Management",
    label: "Google Profile",
    summary:
      "Keep your Google profile accurate and engaging with updated business details, fresh photos and posts, and insights into how customers find you.",
    description:
      "Optimise and manage your Google Business Profile with regular updates, posts, reviews and local visibility improvements.",
    cta: "Improve My Google Profile",
    href: "/growth-audit",
    icon: MapPinned,
    image: {
      src: "/images/googlebusiness.PNG",
      alt: "Google Business Profile management overview",
    },
    tags: ["Posts & photos", "Accurate details", "Insights"],
  },
  {
    id: "reviews",
    title: "Review & Reputation Management",
    label: "Reviews",
    summary:
      "Encourage happy customers to leave reviews, respond to feedback, and build the strong online reputation that helps new customers choose you.",
    description:
      "Build trust before customers even contact you with review generation, monitoring and professional response management.",
    cta: "Grow My Reviews",
    href: "/growth-audit",
    icon: Star,
    image: {
      src: "/images/googlereview.PNG",
      alt: "Review management materials asking customers for Google reviews",
    },
    tags: ["Review requests", "Responses", "Monitoring"],
  },
  {
    id: "ai-assistant",
    title: "AI Customer Response Assistant",
    label: "AI Assistant",
    summary:
      "Give customers quick, helpful answers around the clock. The AI assistant handles common questions and routine requests so no enquiry gets overlooked.",
    description:
      "Give customers quick, helpful answers around the clock. The AI assistant handles common questions and routine requests so no enquiry gets overlooked.",
    cta: "Never Miss an Enquiry",
    href: "/growth-audit",
    icon: Bot,
    image: {
      src: "/images/airesponse.PNG",
      alt: "AI customer response assistant answering website enquiries",
    },
    tags: ["24/7 answers", "Routine requests", "Lead capture"],
  },
  {
    id: "graphics-social",
    title: "Graphics & Social Content",
    label: "Graphics & Social",
    summary:
      "Get polished, on-brand graphics for promotions, campaigns, and everyday business needs, plus custom-designed social posts every week to keep your channels active.",
    description:
      "Keep your business active online with professionally designed graphics and consistent social media content every week.",
    cta: "Get Content Support",
    href: "/growth-audit",
    icon: Palette,
    image: {
      src: "/images/graphics.PNG",
      alt: "On-brand business graphics and social media post designs",
    },
    tags: ["Unlimited graphics", "Weekly posts", "On-brand"],
  },
  {
    id: "email",
    title: "Email Marketing",
    label: "Email",
    summary:
      "Nurture your audience with targeted email campaigns that bring past customers back and turn interest into repeat business.",
    description:
      "Stay connected with existing customers through newsletters, promotions and automated email campaigns that generate repeat business.",
    cta: "Start Email Campaigns",
    href: "/growth-audit",
    icon: Mail,
    image: {
      src: "/images/email.PNG",
      alt: "Email marketing campaign alongside Meta and Google Ads performance panels",
    },
    tags: ["Newsletters", "Promotions", "Automation"],
  },
  {
    id: "ads",
    title: "Meta & Google Ads Management",
    label: "Paid Ads",
    summary:
      "Reach new customers through managed Meta and Google ads, with performance tracked so you can see what your budget is doing.",
    description:
      "Launch targeted advertising campaigns designed to increase visibility, enquiries and return on investment.",
    cta: "Accelerate My Growth",
    href: "/growth-audit",
    icon: Megaphone,
    image: {
      src: "/images/social.PNG",
      alt: "Ad creatives, web banners and social designs in a design workspace",
    },
    tags: ["Meta Ads", "Google Ads", "Tracked results"],
  },
  {
    id: "concierge",
    title: "Marketing Concierge",
    label: "Concierge",
    summary:
      "Need a website update, flyer, campaign or promotion? Think of us as your outsourced marketing department.",
    description:
      "Need a website update, flyer, campaign or promotion? Think of us as your outsourced marketing department.",
    cta: "Let Us Handle It",
    href: "/growth-audit",
    icon: BriefcaseBusiness,
    tags: ["Ad-hoc requests", "Flyers", "Promotions"],
  },
];
