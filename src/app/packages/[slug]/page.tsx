import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMergedPackageBySlug } from "@/lib/adminStore";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getTouristTripSchema,
  getTourProductSchema,
  SITE_URL,
} from "@/lib/seo";
import PackageDetailClient from "@/components/PackageDetailClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getMergedPackageBySlug(slug);
  if (!pkg) {
    return { title: "Package Not Found | Tucan Holidays" };
  }

  const title =
    pkg.metaTitle || `${pkg.name} | From ${pkg.startingPriceLkr} | Tucan Holidays Sri Lanka`;
  return {
    title,
    description: pkg.overview,
    keywords: pkg.targetKeywords,
    alternates: {
      canonical: `${SITE_URL}/packages/${pkg.slug}`,
    },
    openGraph: {
      title,
      description: pkg.tagline,
      url: `${SITE_URL}/packages/${pkg.slug}`,
      images: [{ url: pkg.heroImage, width: 1200, height: 630, alt: pkg.name }],
    },
  };
}

export default async function PackagePage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = await getMergedPackageBySlug(slug);
  if (!pkg) {
    notFound();
  }

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Packages", item: "/packages" },
    { name: pkg.destinationName, item: `/destinations/${pkg.destinationSlug}` },
    { name: pkg.name, item: `/packages/${pkg.slug}` },
  ]);
  const tripSchema = getTouristTripSchema(pkg);
  const productSchema = getTourProductSchema(pkg);
  const faqSchema = getFaqSchema(pkg.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <PackageDetailClient pkg={pkg} />
    </>
  );
}
