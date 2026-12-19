import { MetadataRoute } from "next";
import { profile } from "@/config/profile";
import siteContent from "@/data/site-content.json";
import { featuredProjects } from "@/lib/featured-projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profile.site.url;

  const postUrls = (siteContent.posts || []).map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${baseUrl}/projects` },
    ...featuredProjects.map(({ slug }) => ({ url: `${baseUrl}/projects/${slug}` })),
    ...postUrls,
  ];
}
