
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sembalun-adventure.vercel.app";

  const pages = [
    "",
    "/mount-rinjani",
    "/pergasingan-hill",
    "/anak-dara-hill",
    "/nanggi-hill",
    "/amben-hill",
    "/batu-nunggang-hill",
    "/sembalun-village-tour",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));
}
