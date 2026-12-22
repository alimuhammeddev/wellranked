
import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";

const BASE_URL = "https://wellranked.co.uk";

const routes = [
  "",
  "/about",
  "/blog",
  "/contact",
  "/growth-audit",
  // GROWTH-SUPPORT-DISABLED: uncomment to list the page in the sitemap again.
  // "/growth-support",
  "/how-it-works",
  "/industries",
  "/package-section",
  "/privacy-policy",
  "/services-section",
  "/social-media-management",
  "/why-wellranked",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/blog" ? 0.7 : 0.8,
  }));

  const articles: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...articles];
}