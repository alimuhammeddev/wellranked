import RevealText from "../components/ui/RevealText";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import Eyebrow from "../components/ui/Eyebrow";
import Accent from "../components/ui/Accent";
import Reveal from "../components/Reveal";
import FinalCTA from "../components/CTA";
import PostCard from "./component/PostCard";
import BlogExplorer from "./component/BlogExplorer";
import { categories, posts } from "./posts";
import { createBreadcrumbSchema, createPageMetadata, SITE_URL } from "../seo";

export const metadata = createPageMetadata(
  "Small Business Marketing Advice & Guides | Wellranked",
  "Practical advice for UK small businesses on local SEO, websites, reviews, content and customer support from the Wellranked team.",
  "/blog",
);

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "WellRanked Journal",
  url: `${SITE_URL}/blog`,
  inLanguage: "en-GB",
  publisher: { "@id": `${SITE_URL}/#organization` },
  blogPost: posts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.date,
    image: `${SITE_URL}${post.image.src}`,
  })),
};

export default function Blog() {
  const [featured] = posts;

  return (
    <>
      <JsonLd data={createBreadcrumbSchema("Blog", "/blog")} />
      <JsonLd data={blogSchema} />

      <section className="relative overflow-hidden bg-paper pt-32 md:pt-40">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="rise">
            <ol className="flex items-center gap-2 text-sm text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-ink/30">/</li>
              <li aria-current="page" className="text-ink">Insights</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-8 border-b border-ink/10 pb-12 md:mt-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="rise [animation-delay:60ms]">
                <Eyebrow>The WellRanked Journal</Eyebrow>
              </div>
              <h1 className="split-reveal mt-6 text-display-xl font-semibold text-ink [animation-delay:120ms]">
                <RevealText>Practical ideas to help your business{" "}
                <Accent>get found and grow.</Accent></RevealText>
              </h1>
            </div>
            <p className="rise text-lg leading-relaxed text-muted [animation-delay:200ms] lg:col-span-4 lg:pb-3">
              Straightforward guidance for UK small businesses. No jargon, just
              useful next steps.
            </p>
          </div>

          <div className="rise py-12 [animation-delay:260ms] md:py-16">
            <PostCard post={featured} variant="feature" headingLevel="h2" eager />
          </div>
        </div>
      </section>

      <section className="bg-paper pb-24 md:pb-32" aria-labelledby="all-articles">
        <div className="container-x">
          <Reveal className="mb-8 flex items-end justify-between">
            <h2 id="all-articles" className="split-reveal text-display-sm font-semibold text-ink">
              <RevealText>All articles</RevealText>
            </h2>
          </Reveal>
          <BlogExplorer posts={posts} categories={categories} />
        </div>
      </section>

      <FinalCTA
        title={
          <>
            Want these ideas applied to <Accent tone="sky">your business?</Accent>
          </>
        }
      />
    </>
  );
}
