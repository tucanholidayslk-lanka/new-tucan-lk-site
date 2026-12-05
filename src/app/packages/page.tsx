import type { Metadata } from "next";
import PackagesIndexClient from "@/components/PackagesIndexClient";
import { getMergedDestinations, getMergedPackages } from "@/lib/adminStore";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Outbound Tour Packages from Sri Lanka in LKR | Tucan Holidays",
  description:
    "Compare all outbound holiday packages departing Colombo (CMB) in transparent LKR—including Thailand, Malaysia, Singapore, Dubai, Maldives, Vietnam, Bali, Baku & Europe.",
  alternates: {
    canonical: `${SITE_URL}/packages`,
  },
};

export default async function PackagesPage() {
  const [packages, destinations] = await Promise.all([
    getMergedPackages(),
    getMergedDestinations(),
  ]);

  return (
    <PackagesIndexClient
      initialPackages={packages}
      initialDestinations={destinations}
    />
  );
}
