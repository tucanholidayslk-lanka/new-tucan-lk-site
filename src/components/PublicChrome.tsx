"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { buildWhatsappUrl, CONTACT_INFO } from "@/lib/siteConfig";

export default function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  const whatsappHref = buildWhatsappUrl(
    "Hi Tucan Holidays! I'd like to enquire about an outbound holiday package from Colombo."
  );

  return (
    <>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${CONTACT_INFO.colomboWhatsappDisplay}`}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-extrabold text-xs sm:text-sm shadow-2xl transition-transform hover:scale-105"
      >
        <span className="text-base leading-none">💬</span>
        <span>WhatsApp {CONTACT_INFO.colomboWhatsappDisplay}</span>
      </a>
    </>
  );
}
