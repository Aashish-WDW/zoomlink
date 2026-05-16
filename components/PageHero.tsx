import Image from "next/image";
import Link from "next/link";

interface Breadcrumb {
  label: string;
  href: string;
}

interface PageHeroProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  imageUrl: string;
  imageAlt: string;
  breadcrumbs?: Breadcrumb[];
}

export default function PageHero({
  badge,
  title,
  titleAccent,
  subtitle,
  imageUrl,
  imageAlt,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative h-[420px] sm:h-[480px] lg:h-[540px] flex flex-col justify-end overflow-hidden bg-brand-blue">
      {/* Background image */}
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        className="object-cover opacity-80"
        priority
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

      {/* Dot pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="page-dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="0" cy="0" r="1" fill="rgba(255,255,255,0.06)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#page-dots)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full pt-28">
        {/* Breadcrumbs */}
        {breadcrumbs && (
          <nav className="flex items-center gap-2 mb-4">
            <Link href="/" className="text-white/40 text-xs hover:text-white/70 transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="text-white/30 text-xs">/</span>
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-white/60 text-xs">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="text-white/40 text-xs hover:text-white/70 transition-colors">
                    {crumb.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Badge */}
        {badge && (
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-brand-green" />
            <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
              {badge}
            </span>
          </div>
        )}

        {/* Title */}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
          {title}
          {titleAccent && (
            <>
              {" "}
              <em className="italic font-medium text-brand-green">{titleAccent}</em>
            </>
          )}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-white/55 mt-3 text-base sm:text-lg max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
