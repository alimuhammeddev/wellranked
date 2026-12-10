import {
  BarChart3,
  ClipboardCheck,
  FolderOpen,
  Globe,
  Search,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type ProcessStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/** The customer journey, from first conversation to ongoing delivery. */
export const processSteps: ProcessStep[] = [
  {
    title: "Free Growth Audit",
    description:
      "We review your website, Google visibility, reviews, content and lead generation setup.",
    icon: Search,
  },
  {
    title: "Clear Improvement Plan",
    description:
      "We identify the biggest opportunities and recommend the package that best fits your business.",
    icon: ClipboardCheck,
  },
  {
    title: "Fast Onboarding",
    description:
      "We collect your business details, brand assets, website access and service information.",
    icon: FolderOpen,
  },
  {
    title: "Website & Marketing Setup",
    description:
      "Our team improves your website, Google profile, AI tools and marketing foundations.",
    icon: Globe,
  },
  {
    title: "Monthly Delivery",
    description:
      "We manage your website, SEO, reviews, content, graphics and campaigns every month.",
    icon: TrendingUp,
  },
  {
    title: "Simple Reporting",
    description:
      "Receive easy-to-understand updates showing what was completed and what improved.",
    icon: BarChart3,
  },
];
