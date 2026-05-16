import Link from "next/link";
import Image from "next/image";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Upcoming", href: "/upcoming" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

const projectLinks = [
  { label: "Zoom Water", href: "/upcoming" },
  { label: "Zoom Petrol Stations", href: "/upcoming" },
  { label: "JV with Al Maftol", href: "/upcoming" },
  { label: "Janoub Enterprises", href: "/partners" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Brand block */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <div className="relative w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
                <Image src="/logo.png" alt="Zoomlink" fill className="object-cover" sizes="36px" />
              </div>
              <span className="font-bold text-[1.05rem] tracking-[0.1em] uppercase leading-none">
                <span className="text-white">ZOOM</span><span className="text-brand-green">LINK</span>
              </span>
            </Link>

            <p className="text-brand-green text-xs font-semibold tracking-[0.15em] uppercase mb-3">
              Building the Future of Saudi Arabia
            </p>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs mb-6">
              A proven 12-year B2B distribution engine scaling to a SAR 14M
              industrial platform across the Western Region of Saudi Arabia.
            </p>

            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-white/50 text-sm">
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 flex-shrink-0">
                  <path d="M2 4L8 9L14 4M2 4H14V12H2V4Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
                </svg>
                <a href="mailto:zoomlinktrd@gmail.com" className="hover:text-white transition-colors">
                  zoomlinktrd@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-white/50 text-sm">
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 flex-shrink-0">
                  <path d="M8 2C5.79 2 4 3.79 4 6C4 9.5 8 14 8 14C8 14 12 9.5 12 6C12 3.79 10.21 2 8 2ZM8 7.5C7.17 7.5 6.5 6.83 6.5 6C6.5 5.17 7.17 4.5 8 4.5C8.83 4.5 9.5 5.17 9.5 6C9.5 6.83 8.83 7.5 8 7.5Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
                </svg>
                <span>Jeddah, Saudi Arabia</span>
              </div>
            </div>
          </div>

          {/* Company links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/30 mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/30 mb-5">
              Projects
            </h4>
            <ul className="space-y-3">
              {projectLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {year} Zoomlink Trading Limited. All rights reserved.
          </p>
          <p className="text-white/25 text-xs">
            Jeddah · Makkah · Madinah · Western Region, KSA
          </p>
        </div>
      </div>
    </footer>
  );
}
