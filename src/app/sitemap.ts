import type { MetadataRoute } from "next";

const BASE_URL = "https://studiocreativ.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/realisations", "/a-propos", "/contact", "/mentions-legales", "/cgv", "/cookies"];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" ? 0.9 : 0.6,
  }));
}
