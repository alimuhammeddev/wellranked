import JsonLd from "../../components/JsonLd";
import ArticleLayout from "../component/ArticleLayout";
import SeoSmallBusinessArticleBody, { SeoLede } from "../component/SeoSmallBusinessArticle";
import { getPost } from "../posts";
import { createArticleSchema } from "../articleSchema";
import { createBreadcrumbSchema, createPageMetadata } from "../../seo";

const post = getPost("seo-for-small-business-uk");

export const metadata = createPageMetadata(
  "SEO for Small Business UK: Complete 2026 Guide | WellRanked",
  "Plain-English SEO for small business in the UK: the four parts of SEO, a realistic 12-month timeline, a 2026 checklist and a free SEO health check.",
  "/blog/seo-for-small-business-uk",
  {
    image: { url: post.image.src, alt: post.image.alt, width: post.image.width, height: post.image.height },
    article: { publishedTime: post.date, section: post.category },
  },
);

const faqs = [
  {
    question: "Is SEO worth it for a small business in the UK?",
    answer:
      "Yes, for most businesses whose customers search before they buy. SEO keeps working after the effort is done, unlike paid ads, which stop the day you stop paying. It is least worthwhile for businesses with very low search demand or those that need customers this month, where ads are a better short-term fit.",
  },
  {
    question: "How much does SEO cost for a small business in the UK?",
    answer:
      "It depends on your competition, your starting point and how much work is involved. Monthly SEO support for small businesses commonly ranges from a few hundred pounds to around two thousand pounds a month.",
  },
  {
    question: "How long does SEO take to work?",
    answer:
      "Most small businesses see early movement in three to four months and meaningful results in six to twelve. Local results through Google Business Profile often improve faster than website rankings.",
  },
  {
    question: "What is the difference between SEO and local SEO?",
    answer:
      "SEO improves your website's visibility in search results generally. Local SEO focuses on searches with local intent, mainly through your Google Business Profile, reviews and consistent listings.",
  },
  {
    question: "Is Google Business Profile part of SEO?",
    answer:
      "Yes. Your Google Business Profile is the core of local SEO and often drives more calls than your website.",
  },
  {
    question: "Can I do SEO myself?",
    answer:
      "Yes. Many owners handle their Google profile, collect reviews and write helpful pages. Technical fixes, migrations and competitive markets are where expert help usually pays for itself.",
  },
  {
    question: "How do I get my business mentioned in AI Overviews and ChatGPT?",
    answer:
      "Keep your details consistent everywhere, build genuine reviews on several platforms, publish direct answers to customer questions, earn mentions on trusted sites, and do not block AI search crawlers.",
  },
  {
    question: "Do I need a blog for SEO?",
    answer:
      "Not always. Strong service and location pages matter more for most small businesses. A blog helps when it answers real customer questions and links back to your services.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function SeoSmallBusinessArticlePage() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema(
          "SEO for Small Businesses in the UK",
          "/blog/seo-for-small-business-uk",
        )}
      />
      <JsonLd data={createArticleSchema(post)} />
      <JsonLd data={faqSchema} />
      <ArticleLayout post={post} lede={<SeoLede />}>
        <SeoSmallBusinessArticleBody />
      </ArticleLayout>
    </>
  );
}
