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
      {/* Scenic Holiday Photography + Directional Left/Bottom Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-center animate-hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-medium text-white shadow-sm"
            >
              {breadcrumbs.map((crumb, idx) => (
                <span key={idx} className="flex items-center gap-2">
                  {idx > 0 && <span className="text-white/50">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-toucan-yellow transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-toucan-yellow font-bold truncate max-w-xs">
                      {crumb.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-toucan-charcoal/85 backdrop-blur-md border border-toucan-yellow/50 text-xs font-bold tracking-wide text-toucan-yellow shadow-sm">
            {eyebrow}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl leading-[1.08] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
          {title}
        </h1>

        <p className="text-sm sm:text-lg text-white/95 max-w-2xl leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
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
                  className="px-5 py-3 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/30 text-white font-bold text-xs sm:text-sm transition-colors shadow-md"
                >
                  {secondaryCta.label}
                </a>
              ) : (
                <Link
                  href={secondaryCta.href}
                  className="px-5 py-3 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/30 text-white font-bold text-xs sm:text-sm transition-colors shadow-md"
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
