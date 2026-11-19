import BlogArticle from "../component/BlogArticle";
import JsonLd from "../../components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "../../seo";

export const metadata = createPageMetadata(
  "Small Business Website Cost UK: 2026 Price Guide",
  "Small business website cost UK guide for 2026: real price ranges for DIY, freelancer and agency builds, running costs, hidden fees and how to budget.",
  "/blog/small-business-website-cost-uk",
);

export default function SmallBusinessWebsiteCostArticle() {
  return (
    <main className="min-h-screen bg-white">
      <JsonLd
        data={createBreadcrumbSchema(
          "Small Business Website Cost UK",
          "/blog/small-business-website-cost-uk",
        )}
      />
      <BlogArticle />
    </main>
  );
}
