export const SITE_URL = "https://www.tucanholidays.lk";
export const COMPANY_NAME = "Tucan Holidays";
export const BRAND_TAGLINE = "Sri Lanka & UK Outbound Travel Specialists";

export const CONTACT_INFO = {
  colomboAddress: "Level 4, Galle Road Regional Desk, Colombo 03, Sri Lanka",
  colomboPhoneDisplay: "+94 11 234 5678",
  colomboWhatsappNumber: "94771234567",
  colomboWhatsappDisplay: "+94 77 123 4567",
  londonAddress: "London Client Management HQ, United Kingdom",
  email: "colombo@tucanholidays.lk",
  ukEmail: "enquiries@tucanholidays.uk",
  hours: "Mon–Sat 9:00 AM – 7:00 PM IST (24/7 Emergency Concierge)",
  facebookUrl: "https://web.facebook.com/profile.php?id=61596315071623",
  instagramUrl: "https://www.instagram.com/tucanholidaysuk/",
};

export interface LkrBracket {
  id: "all" | "below-150k" | "150k-250k" | "250k-400k" | "above-400k";
  label: string;
  shortLabel: string;
  description: string;
}

export const LKR_BRACKETS: LkrBracket[] = [
  {
    id: "all",
    label: "All LKR Budgets",
    shortLabel: "All Budgets",
    description: "Every outbound package departing from Colombo (CMB)",
  },
  {
    id: "below-150k",
    label: "Below LKR 150,000",
    shortLabel: "Below 150k",
    description: "Short-haul weekend breaks & budget island escapes",
  },
  {
    id: "150k-250k",
    label: "LKR 150,000 – 250,000",
    shortLabel: "150k – 250k",
    description: "Best-selling Thailand, Malaysia & India tours",
  },
  {
    id: "250k-400k",
    label: "LKR 250,000 – 400,000",
    shortLabel: "250k – 400k",
    description: "Dubai, Bali, Vietnam, Maldives & Singapore twin-centres",
  },
  {
    id: "above-400k",
    label: "Above LKR 400,000",
    shortLabel: "Above 400k",
    description: "Europe, UK, Japan & ultra-luxury water villa retreats",
  },
];

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString("en-US")}`;
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.colomboWhatsappNumber}?text=${encodeURIComponent(message)}`;
}
