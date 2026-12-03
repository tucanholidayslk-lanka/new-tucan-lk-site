import type { MetadataRoute } from "next";
import { getAllDestinationSlugs } from "@/lib/destinations";
import { getAllPackageSlugs } from "@/lib/packages";
import { getAllCollectionSlugs } from "@/lib/collections";
import { getAllGuideSlugs } from "@/lib/guides";
import { SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/outbound-tours-from-sri-lanka",
    "/about-us",
    "/contact-colombo",
    "/packages",
    "/visa-assistance-sri-lanka",
    "/tailor-made-quote",
    "/guides",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.9,
  }));

  const destRoutes = getAllDestinationSlugs().map((slug) => ({
    url: `${SITE_URL}/destinations/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const pkgRoutes = getAllPackageSlugs().map((slug) => ({
    url: `${SITE_URL}/packages/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const collectionRoutes = getAllCollectionSlugs().map((slug) => ({
    url: `${SITE_URL}/collections/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const guideRoutes = getAllGuideSlugs().map((slug) => ({
    url: `${SITE_URL}/guides/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...destRoutes, ...pkgRoutes, ...collectionRoutes, ...guideRoutes];
}
