import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { basePath } from "@/lib/paths";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          `${basePath}/admin`,
          `${basePath}/admin/`,
          `${basePath}/search`,
          `${basePath}/api/`,
        ],
      },
    ],
    sitemap: `${site.url.replace(/\/$/, "")}${basePath}/sitemap.xml`,
    host: site.url,
  };
}
