import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** /robots.txt: everything is open to search engines. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
