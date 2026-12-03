import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllDestinationSlugs, getDestinationBySlug } from "@/lib/destinations";
import { getPackagesByDestination } from "@/lib/packages";
import { getBreadcrumbSchema, getFaqSchema, SITE_URL } from "@/lib/seo";
import DestinationClient from "@/components/DestinationClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDestinationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) {
    return { title: "Destination Not Found | Tucan Holidays" };
  }
  return {
    title: dest.metaTitle,
    description: dest.seoDescription,
    keywords: dest.targetKeywords,
    alternates: {
      canonical: `${SITE_URL}/destinations/${dest.slug}`,
    },
    openGraph: {
      title: dest.metaTitle,
      description: dest.seoDescription,
      url: `${SITE_URL}/destinations/${dest.slug}`,
      images: [{ url: dest.heroImage, width: 1200, height: 630, alt: dest.title }],
    },
  };
}

export default async function DestinationHubPage({ params }: PageProps) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) {
    notFound();
  }

  const relatedPackages = getPackagesByDestination(dest.slug);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Outbound Tours", item: "/outbound-tours-from-sri-lanka" },
    { name: dest.shortName, item: `/destinations/${dest.slug}` },
  ]);
  const faqSchema = getFaqSchema(dest.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <DestinationClient destination={dest} packages={relatedPackages} />
    </>
  );
}
