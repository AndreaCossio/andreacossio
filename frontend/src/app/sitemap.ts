import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** /sitemap.xml: the site is a single page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", site.url).toString() }];
}
