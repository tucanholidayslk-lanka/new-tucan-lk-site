export default function TrustBar() {
  const pillars = [
    {
      title: "Transparent All-Inclusive LKR Pricing",
      description:
        "Clear rupee pricing covering CMB flights, hotels, airport transfers, and taxes—no hidden dollar surcharges.",
      icon: "💱",
      highlight: "LKR All-In Rates",
    },
    {
      title: "Dedicated Sri Lankan Visa Assistance",
      description:
        "Full handling for UAE, Singapore, Vietnam, Azerbaijan e-Visas & VFS Colombo Schengen/UK visitor dossiers.",
      icon: "🛂",
      highlight: "High Approval Prep",
    },
    {
      title: "Direct Colombo (CMB) Departures",
      description:
        "Optimised direct & 1-stop flight schedules from Katunayake with experienced Sri Lankan tour leaders.",
      icon: "✈️",
      highlight: "Escorted & Private",
    },
    {
      title: "London & Colombo Dual Expertise",
      description:
        "Backed by our UK-registered London HQ and Colombo desk—unlocking superior global resort & airline rates.",
      icon: "🌍",
      highlight: "24/7 Dual Support",
    },
  ];

  return (
    <section aria-label="Why Book with Tucan Holidays Sri Lanka" className="bg-white py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Why Sri Lankan Travellers Choose Tucan Holidays</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-toucan-cream/80 rounded-2xl p-6 sm:p-7 border border-gray-200 hover:border-toucan-green/30 hover:shadow-md transition-all flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="text-3xl">{pillar.icon}</span>
                  <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-toucan-green/10 text-toucan-green border border-toucan-green/20">
                    {pillar.highlight}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-toucan-charcoal mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
