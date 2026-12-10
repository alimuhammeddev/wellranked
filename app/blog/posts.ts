export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date, used for <time dateTime> and structured data. */
  date: string;
  readingMinutes: number;
  image: { src: string; alt: string; width: number; height: number };
};

/** Newest first. Add new articles here to list them on /blog, the homepage and the RSS feed. */
export const posts: BlogPost[] = [
  {
    slug: "google-ads-vs-facebook-ads-small-business",
    title: "Google Ads vs Facebook Ads for Small Businesses: Where Should Your Budget Go?",
    excerpt:
      "Google Ads or Facebook Ads? A UK guide to how each platform works, what clicks and leads cost in 2026, and which one suits your small business, with clear verdicts by business type.",
    category: "Paid advertising",
    date: "2026-12-09",
    readingMinutes: 11,
    image: {
      src: "/images/social.PNG",
      alt: "Ad creatives and social media designs on a desktop monitor and laptop",
      width: 1536,
      height: 1024,
    },
  },
  {
    slug: "seo-for-small-business-uk",
    title: "SEO for Small Businesses in the UK: The Complete 2026 Guide",
    excerpt:
      "A practical four-part guide to technical SEO, on-page SEO, local SEO and authority for UK small businesses, with a realistic 12-month timeline and a complete 2026 checklist.",
    category: "Search & local SEO",
    date: "2026-11-30",
    readingMinutes: 7,
    image: {
      src: "/images/seo.PNG",
      alt: "Local SEO dashboard and Google map visibility",
      width: 1536,
      height: 1024,
    },
  },
  {
    slug: "small-business-website-cost-uk",
    title: "Small Business Website Cost UK: How Much Should You Pay in 2026?",
    excerpt:
      "How much should a UK small business pay for a website in 2026? This guide compares DIY, freelancer, agency and monthly-plan routes, explains running costs and hidden fees, and shows how to budget, measure return and choose a build that search engines can crawl and customers can trust.",
    category: "Small business websites",
    date: "2026-11-10",
    readingMinutes: 20,
    image: {
      src: "/images/small-business-website-cost-uk-photo.jpg",
      alt: "Laptop displaying a website analytics dashboard",
      width: 1600,
      height: 1140,
    },
  },
];

export function getPost(slug: string) {
  const post = posts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
}

export function formatPostDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export const categories = Array.from(new Set(posts.map((post) => post.category)));
