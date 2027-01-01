import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/film";
import { QUOTES } from "@/data/quotes";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/film",
    "/docu",
    "/bonus",
    "/download",
    "/about",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const quoteRoutes = QUOTES.map((q) => ({
    url: `${SITE_URL}/repliques/${q.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...quoteRoutes];
}