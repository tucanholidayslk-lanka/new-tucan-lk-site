import type { MetadataRoute } from "next";
import { getMergedDestinations, getMergedPackages } from "@/lib/adminStore";
import { getAllCollectionSlugs } from "@/lib/collections";
import { getAllGuideSlugs } from "@/lib/guides";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [destinations, packages] = await Promise.all([
    getMergedDestinations(),
    getMergedPackages(),
  ]);

  const now = new Date();

  const staticRoutes = [
    "",
    "/outbound-tours-from-sri-lanka",
    "/packages",
    "/visa-assistance-sri-lanka",
    "/tailor-made-quote",
    "/guides",
    "/about-us",
    "/contact-colombo",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.9,
  }));

  const destRoutes = destinations.map((dest) => ({
    url: `${SITE_URL}/destinations/${dest.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const pkgRoutes = packages.map((pkg) => ({
    url: `${SITE_URL}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const collectionRoutes = getAllCollectionSlugs().map((slug) => ({
    url: `${SITE_URL}/collections/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const guideRoutes = getAllGuideSlugs().map((slug) => ({
    url: `${SITE_URL}/guides/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...destRoutes, ...pkgRoutes, ...collectionRoutes, ...guideRoutes];
}
