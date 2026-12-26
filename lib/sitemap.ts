import type { MetadataRoute } from "next";
import { androidApps } from "./android-apps.ts";
import type { BuildLogEntry } from "./build-log";

const baseUrl = "https://www.heykakaa.com";

export function createSitemap(
  entries: readonly Pick<BuildLogEntry, "slug">[] = [],
): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/projects",
    ...androidApps.map((app) => `/projects/${app.slug}`),
    "/build-log",
    "/guides/app-prd-srs",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return [
    ...pages.map((path) => ({ url: `${baseUrl}${path}` })),
    ...entries.map((entry) => ({ url: `${baseUrl}/build-log/${entry.slug}` })),
  ];
}
