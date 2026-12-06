"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuickEnquiryModal from "@/components/QuickEnquiryModal";
import { buildWhatsappUrl, CONTACT_INFO } from "@/lib/siteConfig";

export default function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [fallbackModalOpen, setFallbackModalOpen] = useState(false);
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  const whatsappHref = buildWhatsappUrl(
    "Hi Tucan Holidays! I'd like to enquire about an outbound holiday package from Colombo."
  );

  const handleMobileEnquireClick = () => {
    const event = new CustomEvent("tucan:open-enquiry", { cancelable: true });
    const notHandledByPage = window.dispatchEvent(event);
    if (notHandledByPage) {
      setFallbackModalOpen(true);
    }
  };

  return (
    <>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />

      {/* Desktop Floating WhatsApp Concierge Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${CONTACT_INFO.colomboWhatsappDisplay}`}
        className="hidden lg:flex fixed bottom-5 right-5 z-50 items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-extrabold text-sm shadow-2xl transition-transform hover:scale-105"
      >
        <span className="text-base leading-none">💬</span>
        <span>WhatsApp {CONTACT_INFO.colomboWhatsappDisplay}</span>
      </a>

      {/* Mobile Floating Enquiry + WhatsApp Bar */}
      <div className="lg:hidden fixed bottom-4 inset-x-4 sm:left-auto sm:right-5 z-50 flex items-center justify-end gap-2.5 pointer-events-none">
        <button
          type="button"
          onClick={handleMobileEnquireClick}
          className="pointer-events-auto flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-xs sm:text-sm shadow-2xl border-2 border-toucan-charcoal/15 cursor-pointer active:scale-95 transition-transform"
        >
          <span className="text-sm leading-none">✉️</span>
          <span>Enquire Now</span>
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp ${CONTACT_INFO.colomboWhatsappDisplay}`}
          className="pointer-events-auto flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-extrabold text-xs sm:text-sm shadow-2xl shrink-0 active:scale-95 transition-transform"
        >
          <span className="text-sm leading-none">💬</span>
          <span>WhatsApp</span>
        </a>
      </div>

      <QuickEnquiryModal
        isOpen={fallbackModalOpen}
        onClose={() => setFallbackModalOpen(false)}
        defaultDestination="Outbound Holiday"
      />
    </>
  );
}
