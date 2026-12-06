import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/agent-profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: SITE_URL, lastModified: now },
    { url: `${SITE_URL}/resume`, lastModified: now },
    { url: `${SITE_URL}/ai-agents`, lastModified: now },
    { url: `${SITE_URL}/ai-agents.md`, lastModified: now },
    { url: `${SITE_URL}/llms.txt`, lastModified: now },
  ];
}
