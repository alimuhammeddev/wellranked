import JsonLd from "../../components/JsonLd";
import ArticleLayout from "../component/ArticleLayout";
import GoogleVsMetaAdsArticleBody, {
  GoogleVsMetaLede,
  googleVsMetaFaqs,
} from "../component/GoogleVsMetaAdsArticle";
import { getPost } from "../posts";
import { createArticleSchema } from "../articleSchema";
import { createBreadcrumbSchema, createPageMetadata } from "../../seo";

const post = getPost("google-ads-vs-facebook-ads-small-business");

export const metadata = createPageMetadata(
  "Google Ads vs Facebook Ads for Small Business (UK Guide)",
  "Google Ads or Facebook Ads? A UK guide to costs, intent vs discovery and which platform suits your small business, with verdicts by business type.",
  "/blog/google-ads-vs-facebook-ads-small-business",
  {
    image: { url: post.image.src, alt: post.image.alt, width: post.image.width, height: post.image.height },
    article: { publishedTime: post.date, section: post.category },
  },
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: googleVsMetaFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function GoogleVsMetaAdsArticlePage() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema(
          "Google Ads vs Facebook Ads for Small Businesses",
          "/blog/google-ads-vs-facebook-ads-small-business",
        )}
      />
      <JsonLd data={createArticleSchema(post)} />
      <JsonLd data={faqSchema} />
      <ArticleLayout post={post} lede={<GoogleVsMetaLede />}>
        <GoogleVsMetaAdsArticleBody />
      </ArticleLayout>
    </>
  );
}
