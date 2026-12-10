import JsonLd from "../../components/JsonLd";
import ArticleLayout from "../component/ArticleLayout";
import WebsiteCostArticleBody, { WebsiteCostLede } from "../component/BlogArticle";
import { getPost } from "../posts";
import { createArticleSchema } from "../articleSchema";
import { createBreadcrumbSchema, createPageMetadata } from "../../seo";

const post = getPost("small-business-website-cost-uk");

export const metadata = createPageMetadata(
  "Small Business Website Cost UK: 2026 Price Guide",
  "Small business website cost UK guide for 2026: real price ranges for DIY, freelancer and agency builds, running costs, hidden fees and how to budget.",
  "/blog/small-business-website-cost-uk",
  {
    image: { url: post.image.src, alt: post.image.alt, width: post.image.width, height: post.image.height },
    article: { publishedTime: post.date, section: post.category },
  },
);

export default function SmallBusinessWebsiteCostArticle() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema(
          "Small Business Website Cost UK",
          "/blog/small-business-website-cost-uk",
        )}
      />
      <JsonLd data={createArticleSchema(post)} />
      <ArticleLayout post={post} lede={<WebsiteCostLede />}>
        <WebsiteCostArticleBody />
      </ArticleLayout>
    </>
  );
}
