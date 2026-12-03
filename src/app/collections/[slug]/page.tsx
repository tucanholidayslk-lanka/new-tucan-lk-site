import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllCollectionSlugs,
  getCollectionBySlug,
} from "@/lib/collections";
import { getMergedDepartures, getMergedPackages } from "@/lib/adminStore";
import PackageCard from "@/components/PackageCard";
import { getBreadcrumbSchema, getFaqSchema, SITE_URL } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCollectionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: "Collection Not Found | Tucan Holidays" };
  return {
    title: col.metaTitle,
    description: col.description,
    alternates: {
      canonical: `${SITE_URL}/collections/${col.slug}`,
    },
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) notFound();

  const [allPackages, fixedDepartureCalendar] = await Promise.all([
    getMergedPackages(),
    getMergedDepartures(),
  ]);
  const matchingPackages = allPackages.filter((p) => p.styles.includes(col.slug));
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Outbound Tours", item: "/outbound-tours-from-sri-lanka" },
    { name: col.badge, item: `/collections/${col.slug}` },
  ]);
  const faqSchema = getFaqSchema(col.faqs);

  return (
    <main className="min-h-screen bg-toucan-cream">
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

      <section className="relative bg-toucan-charcoal text-white py-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={col.heroImage}
            alt={col.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-toucan-charcoal via-toucan-charcoal/90 to-toucan-charcoal/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto space-y-4">
          <span className="inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal">
            {col.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black max-w-4xl">{col.title}</h1>
          <p className="text-sm sm:text-lg text-gray-200 max-w-3xl">{col.tagline}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="bg-white rounded-3xl border border-gray-200 p-7 sm:p-9 space-y-6">
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{col.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {col.keyBenefits.map((b) => (
              <div key={b.title} className="p-5 rounded-2xl bg-toucan-cream border border-gray-200/80 space-y-1.5">
                <span className="text-2xl block">{b.icon}</span>
                <h2 className="font-extrabold text-toucan-charcoal">{b.title}</h2>
                <p className="text-xs sm:text-sm text-gray-600">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {col.slug === "fixed-departure-group-tours" && (
          <section className="bg-white rounded-3xl border border-gray-200 p-7 space-y-4">
            <h2 className="text-2xl font-black text-toucan-charcoal">
              2026 / 2027 Fixed-Departure Calendar (Escorted from CMB)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="py-3 pr-4 font-extrabold">Date</th>
                    <th className="py-3 pr-4 font-extrabold">Package</th>
                    <th className="py-3 pr-4 font-extrabold">Duration</th>
                    <th className="py-3 pr-4 font-extrabold">LKR Price</th>
                    <th className="py-3 font-extrabold">Escort</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {fixedDepartureCalendar.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 pr-4 font-bold">{row.departureDate}</td>
                      <td className="py-3 pr-4">
                        <Link
                          href={`/packages/${row.packageSlug}`}
                          className="font-bold text-toucan-green hover:underline"
                        >
                          {row.tourName}
                        </Link>
                      </td>
                      <td className="py-3 pr-4">{row.duration}</td>
                      <td className="py-3 pr-4 font-black">{row.priceLkr}</td>
                      <td className="py-3 text-gray-600">{row.tourLeader}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {matchingPackages.length > 0 ? (
          <section className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black text-toucan-charcoal">
              Recommended Packages in This Collection
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingPackages.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          </section>
        ) : (
          <div className="bg-toucan-charcoal text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-black">Custom Corporate / MICE Proposal in 24 Hours</h2>
              <p className="text-sm text-gray-200 mt-1">
                Tell us your delegate count, target city (Bangkok, KL, Dubai, Baku, or London), and LKR per-head budget.
              </p>
            </div>
            <Link
              href="/tailor-made-quote"
              className="px-6 py-3.5 rounded-xl bg-toucan-yellow text-toucan-charcoal font-black text-sm shrink-0"
            >
              Request MICE Proposal →
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
