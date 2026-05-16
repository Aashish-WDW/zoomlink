"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  {
    label: "About",
    href: "/about",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    label: "Projects",
    href: "/projects",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: "Upcoming",
    href: "/upcoming",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    label: "Partners",
    href: "/partners",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    label: "Contact",
    href: "/contact",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

const homeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M3 12L12 3L21 12M5 10V20H9V15H15V20H19V10" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Top bar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_2px_24px_rgba(3,23,90,0.10)]" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <Image src="/logo.png" alt="Zoomlink" fill className="object-cover" sizes="48px" priority />
              </div>
              <span className="font-bold text-[1.05rem] tracking-[0.1em] uppercase leading-none">
                <span className="text-brand-blue">ZOOM</span><span className="text-brand-green">LINK</span>
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative text-sm font-medium transition-colors duration-200 group ${
                      isActive ? "text-brand-blue" : "text-gray-500 hover:text-brand-blue"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-0.5 bg-brand-green transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center bg-brand-green text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-green-dark transition-colors duration-200"
            >
              Get in Touch
            </Link>

            {/* Mobile: CTA only */}
            <Link
              href="/contact"
              className="md:hidden inline-flex items-center bg-brand-green text-white px-4 py-2 rounded-full text-xs font-semibold hover:bg-brand-green-dark transition-colors duration-200"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Bottom nav — mobile only ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        {/* Frosted glass card */}
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-[0_-4px_24px_rgba(3,23,90,0.10)]">
          <div className="flex items-stretch">
            {/* Home */}
            <Link
              href="/"
              className={`flex flex-col items-center justify-center gap-1 flex-1 py-2.5 px-1 transition-colors duration-200 ${
                pathname === "/" ? "text-brand-green" : "text-gray-400 active:text-brand-blue"
              }`}
            >
              <span className={`transition-transform duration-200 ${pathname === "/" ? "scale-110" : ""}`}>
                {homeIcon}
              </span>
              <span className="text-[9px] font-semibold tracking-wide uppercase">Home</span>
              {pathname === "/" && (
                <span className="absolute bottom-0 w-5 h-0.5 rounded-full bg-brand-green" />
              )}
            </Link>

            {/* Nav links */}
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative flex flex-col items-center justify-center gap-1 flex-1 py-2.5 px-1 transition-colors duration-200 ${
                    isActive ? "text-brand-green" : "text-gray-400 active:text-brand-blue"
                  }`}
                >
                  <span className={`transition-transform duration-200 ${isActive ? "scale-110" : ""}`}>
                    {link.icon}
                  </span>
                  <span className="text-[9px] font-semibold tracking-wide uppercase">
                    {link.label}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 w-5 h-0.5 rounded-full bg-brand-green" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
