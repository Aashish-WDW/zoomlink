"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Preloader() {
  const [fadeOut, setFadeOut] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 1700);
    const t2 = setTimeout(() => setHidden(true), 2250);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (hidden) return null;

  return (
    <div
      className="fixed inset-0 bg-brand-blue flex flex-col items-center justify-center"
      style={{ zIndex: 9999, opacity: fadeOut ? 0 : 1, transition: "opacity 0.55s ease", pointerEvents: fadeOut ? "none" : "auto" }}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pl-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <circle cx="0" cy="0" r="1" fill="rgba(255,255,255,0.06)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pl-grid)" />
        </svg>
      </div>

      {/* Green radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(13,167,30,0.08) 0%, transparent 60%)" }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo mark */}
        <div className="mb-4 preloader-logo relative w-56 h-56">
          <Image
            src="/logo.png"
            alt="Zoomlink"
            fill
            className="object-contain"
            style={{ mixBlendMode: "screen" }}
            sizes="224px"
            priority
          />
        </div>

        {/* Wordmark */}
        <div className="mb-1 preloader-sub">
          <span className="font-bold tracking-[0.14em] uppercase" style={{ fontSize: "1.75rem" }}>
            <span className="text-white">ZOOM</span><span className="text-brand-green">LINK</span>
          </span>
        </div>

        <p className="text-white/30 tracking-[0.38em] uppercase mb-12 preloader-sub" style={{ fontSize: "0.62rem" }}>
          Trading Limited
        </p>

        {/* Progress bar */}
        <div className="w-48 rounded-full overflow-hidden" style={{ height: "1px", background: "rgba(255,255,255,0.1)" }}>
          <div className="h-full bg-brand-green rounded-full preloader-bar" />
        </div>
      </div>
    </div>
  );
}
