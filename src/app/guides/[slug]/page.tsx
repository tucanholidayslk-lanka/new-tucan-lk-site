import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllGuideSlugs, getGuideBySlug } from "@/lib/guides";
import { getPackageBySlug, type PackageDetail } from "@/lib/packages";
import PackageCard from "@/components/PackageCard";
import PageHero from "@/components/PageHero";
import { getArticleSchema, getBreadcrumbSchema, getFaqSchema, SITE_URL } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found | Tucan Holidays" };
  return {
    title: guide.metaTitle,
    description: guide.excerpt,
    keywords: guide.targetKeywords,
    alternates: {
      canonical: `${SITE_URL}/guides/${guide.slug}`,
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.excerpt,
      images: [{ url: guide.heroImage, width: 1200, height: 630, alt: guide.title }],
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedPackages = guide.relatedPackageSlugs
    .map((s) => getPackageBySlug(s))
    .filter((p): p is PackageDetail => Boolean(p));

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Travel Guides", item: "/guides" },
    { name: guide.title, item: `/guides/${guide.slug}` },
  ]);
  const articleSchema = getArticleSchema(guide);
  const faqSchema = getFaqSchema(guide.faqs);

  return (
    <main className="min-h-screen bg-toucan-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <PageHero
        image={guide.heroImage}
        eyebrow={`${guide.category} • ${guide.readTime}`}
        title={guide.title}
        subtitle={`By ${guide.author} • Updated ${guide.updatedAt}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: guide.category },
        ]}
        primaryCta={{ label: "Plan This Trip in LKR →", href: "/tailor-made-quote" }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="bg-white rounded-3xl border border-gray-200 p-7 sm:p-10 shadow-sm space-y-8">
          <p className="text-base sm:text-lg font-medium text-gray-700 leading-relaxed border-l-4 border-toucan-yellow pl-4">
            {guide.excerpt}
          </p>

          {guide.sections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-toucan-charcoal">
                {sec.heading}
              </h2>
              {sec.body.map((para, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {para}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 pt-2">
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm text-gray-700 bg-toucan-cream/70 p-3 rounded-xl border border-gray-200/70"
                    >
                      <span className="text-toucan-green font-black">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {guide.comparisonRows && guide.comparisonHeaders && (
            <section className="space-y-3 pt-2">
              <h2 className="text-xl font-extrabold text-toucan-charcoal">
                Quick Comparison Table
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      {guide.comparisonHeaders.map((h) => (
                        <th key={h} className="py-3 pr-4 font-extrabold text-toucan-charcoal">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {guide.comparisonRows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3 pr-4 font-bold text-toucan-charcoal">{row.item}</td>
                        <td className="py-3 pr-4 text-gray-700">{row.colA}</td>
                        <td className="py-3 pr-4 text-gray-700">{row.colB}</td>
                        {row.colC && <td className="py-3 text-gray-700">{row.colC}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {guide.faqs.length > 0 && (
            <section className="pt-4 border-t border-gray-100 space-y-3">
              <h2 className="text-xl font-extrabold text-toucan-charcoal">FAQs</h2>
              {guide.faqs.map((f, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-toucan-cream border border-gray-200/80">
                  <h3 className="font-bold text-sm text-toucan-charcoal">{f.question}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">{f.answer}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        {relatedPackages.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-black text-toucan-charcoal">
              Related LKR Packages Departing Colombo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPackages.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
