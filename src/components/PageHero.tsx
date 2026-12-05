import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs?: BreadcrumbItem[];
  primaryCta?: {
    label: string;
    href: string;
    external?: boolean;
  };
  secondaryCta?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export default function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="relative h-[380px] sm:h-[440px] lg:h-[480px] bg-toucan-charcoal text-white overflow-hidden flex flex-col justify-end">
      {/* Unobstructed Scenic Holiday Photography */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-center animate-hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 space-y-3">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/80 drop-shadow">
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="flex items-center gap-2">
                {idx > 0 && <span className="text-white/50">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-toucan-yellow font-semibold truncate max-w-xs">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <p className="text-xs sm:text-sm font-semibold tracking-wide text-toucan-yellow drop-shadow">
          {eyebrow}
        </p>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl leading-[1.08] text-white drop-shadow-md">
          {title}
        </h1>

        <p className="text-sm sm:text-lg text-white/90 max-w-2xl leading-relaxed drop-shadow">
          {subtitle}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {primaryCta &&
              (primaryCta.external ? (
                <a
                  href={primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs sm:text-sm transition-colors shadow-lg"
                >
                  {primaryCta.label}
                </a>
              ) : (
                <Link
                  href={primaryCta.href}
                  className="px-6 py-3 rounded-full bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs sm:text-sm transition-colors shadow-lg"
                >
                  {primaryCta.label}
                </Link>
              ))}

            {secondaryCta &&
              (secondaryCta.external ? (
                <a
                  href={secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-xs border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  {secondaryCta.label}
                </a>
              ) : (
                <Link
                  href={secondaryCta.href}
                  className="px-5 py-3 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-xs border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  {secondaryCta.label}
                </Link>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
