import { SITE_URL } from "../seo";
import type { BlogPost } from "./posts";

/** Article structured data shared by every blog post page. */
export function createArticleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image.src}`,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    inLanguage: "en-GB",
    author: {
      "@type": "Organization",
      name: "WellRanked",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "WellRanked",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "235 Tonge Moor Road",
        addressLocality: "Bolton",
        addressRegion: "Greater Manchester",
        postalCode: "BL2 2HR",
        addressCountry: "GB",
      },
      sameAs: [
        "https://www.linkedin.com/company/wellranked-marketing-agency/",
        "https://www.instagram.com/wellrankedmarketing/",
      ],
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };
}
