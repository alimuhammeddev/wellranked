import { ArrowRight, CalendarDays } from "lucide-react";
import Link from "next/link";
import Reveal from "../../components/Reveal";

interface BlogPost {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  href: string;
  icon: string;
}

const articles: BlogPost[] = [
  {
    title: "Small Business Website Cost UK: How Much Should You Pay in 2026?",
    excerpt:
      "How much should a UK small business pay for a website in 2026? This guide compares DIY, freelancer, agency and monthly-plan routes, explains running costs and hidden fees, and shows how to budget, measure return and choose a build that search engines can crawl and customers can trust.",
    category: "Small business websites",
    date: "Nov 10, 2026",
    href: "/blog/small-business-website-cost-uk",
    icon: "£",
  },
  {
    title: "SEO for Small Businesses in the UK: The Complete 2026 Guide",
    excerpt:
      "A practical four-part guide to technical SEO, on-page SEO, local SEO and authority for UK small businesses, with a realistic 12-month timeline and a complete 2026 checklist.",
    category: "Search & local SEO",
    date: "Nov 30, 2026",
    href: "/blog/seo-for-small-business-uk",
    icon: "SEO",
  },
];

export default function BlogHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-136"
        style={{
          backgroundImage: `
            linear-gradient(rgba(20,94,238,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(20,94,238,.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto mt-10 max-w-7xl px-5 py-20 md:mt-20 md:px-8 md:py-24">
        <Reveal className="mx-auto mb-14 max-w-4xl text-center md:mb-16">
          <span className="inline-flex items-center rounded-full border border-[#145EEE] bg-blue-50 px-4 py-1.5 text-sm font-bold tracking-[0.18em] text-[#145EEE]">
            WellRanked Journal
          </span>
          <h1 className="mt-6 text-3xl font-bold leading-tight text-[#102A56] md:text-5xl lg:text-6xl">
            Practical ideas to help your business{" "}
            <span className="text-[#145EEE]">get found and grow.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-600 md:text-xl md:leading-8">
            Straightforward guidance for UK small businesses. No jargon, just
            useful next steps.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal
              key={article.href}
              delay={index * 0.06}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#102A56]/10 bg-white"
            >
              <div className="relative overflow-hidden bg-[#145EEE] px-7 pb-7 pt-6">
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-14 h-44 w-44 rounded-full border border-white/20"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-1 -top-7 h-32 w-32 rounded-full border border-white/20"
                />
                <div className="relative flex items-center justify-between gap-4">
                  <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.13em] text-white">
                    {article.category}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.12em] text-white">
                    2026 GUIDE
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="relative mt-8 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-2xl font-bold text-white"
                >
                  {article.icon}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                  <CalendarDays size={15} aria-hidden="true" />
                  <time>{article.date}</time>
                </div>
                <h2 className="mt-4 text-xl font-bold leading-snug text-[#102A56] transition-colors group-hover:text-[#145EEE]">
                  {article.title}
                </h2>
                <p className="mt-3 line-clamp-4 text-sm leading-7 text-gray-600">
                  {article.excerpt}
                </p>
                <div className="mt-auto border-t border-gray-100 pt-5">
                  <Link
                    href={article.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#145EEE] transition-all group-hover:gap-3"
                  >
                    Read more
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
