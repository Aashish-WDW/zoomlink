import Image from "next/image";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import JanoubSection from "@/components/JanoubSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Partners — Zoomlink Trading Limited",
};

const wataniaImages = [
  {
    url: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=800&q=75",
    alt: "Al Watania poultry and food products",
    caption: "Fresh poultry distribution",
  },
  {
    url: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=75",
    alt: "Cold-chain distribution center",
    caption: "Cold-chain operations",
  },
  {
    url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=75",
    alt: "Fleet of distribution trucks",
    caption: "Dedicated fleet coverage",
  },
];

const maftolImages = [
  {
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=75",
    alt: "Commercial construction project",
    caption: "Large-scale project execution",
  },
  {
    url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=75",
    alt: "HVAC industrial systems",
    caption: "MEP/HVAC systems",
  },
  {
    url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=75",
    alt: "Commercial infrastructure development",
    caption: "Commercial infrastructure",
  },
];

export default function PartnersPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Strategic Alliances"
          title="Our"
          titleAccent="Partners"
          subtitle="Exclusive distribution rights, joint ventures, and strategic mergers powering Zoomlink's expansion."
          imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=75"
          imageAlt="Corporate building representing strategic partnerships"
          breadcrumbs={[{ label: "Partners", href: "/partners" }]}
        />

        {/* Al Watania section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-px bg-brand-green" />
                  <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                    Exclusive Distribution
                  </span>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-blue leading-tight mb-6">
                  Al Watania <br />
                  <em className="italic font-medium">Exclusive Partnership</em>
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Zoomlink holds exclusive regional distribution rights for Al Watania, the Middle East&apos;s largest poultry producer. This strategic partnership positions Zoomlink as the primary distribution channel for Al Watania products across the entire Western Region of Saudi Arabia.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    { title: "Exclusive Regional Rights", desc: "Primary distribution channel for Al Watania products across Jeddah, Makkah, and Madinah." },
                    { title: "Strategic Market Alignment", desc: "Leveraging Al Watania's brand equity to strengthen Zoomlink's institutional B2B position." },
                    { title: "High-Volume Supply Security", desc: "Direct access to industrial-scale production ensures supply chain stability and consistency." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-[#f5f6fa] rounded-xl">
                      <div className="w-8 h-8 rounded-lg bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-brand-green" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-brand-blue text-sm mb-1">{item.title}</h4>
                        <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="font-display text-3xl font-semibold text-brand-blue">#1</div>
                    <div className="text-gray-400 text-xs mt-1">Poultry Producer<br/>Middle East</div>
                  </div>
                  <div className="w-px bg-gray-100" />
                  <div className="text-center">
                    <div className="font-display text-3xl font-semibold text-brand-blue">100%</div>
                    <div className="text-gray-400 text-xs mt-1">Cold-Chain<br/>Integrity</div>
                  </div>
                  <div className="w-px bg-gray-100" />
                  <div className="text-center">
                    <div className="font-display text-3xl font-semibold text-brand-blue">3</div>
                    <div className="text-gray-400 text-xs mt-1">Major Cities<br/>Covered</div>
                  </div>
                </div>
              </div>

              {/* Image grid */}
              <div className="space-y-3">
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <Image
                    src={wataniaImages[0].url}
                    alt={wataniaImages[0].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                    <p className="text-white text-xs">{wataniaImages[0].caption}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {wataniaImages.slice(1).map((img, i) => (
                    <div key={i} className="relative h-40 rounded-2xl overflow-hidden">
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-0.5">
                        <p className="text-white text-[10px]">{img.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Al Maftol JV section */}
        <section className="py-20 bg-brand-blue relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="maftol-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#maftol-grid)" />
            </svg>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Images */}
              <div className="space-y-3 order-2 lg:order-1">
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <Image
                    src={maftolImages[0].url}
                    alt={maftolImages[0].alt}
                    fill
                    className="object-cover opacity-80"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1 border border-white/20">
                    <p className="text-white text-xs">{maftolImages[0].caption}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {maftolImages.slice(1).map((img, i) => (
                    <div key={i} className="relative h-40 rounded-2xl overflow-hidden">
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        className="object-cover opacity-80"
                        sizes="(max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute bottom-2 left-2 bg-white/10 backdrop-blur-sm rounded-lg px-2 py-0.5 border border-white/15">
                        <p className="text-white text-[10px]">{img.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-px bg-brand-green" />
                  <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                    Joint Venture
                  </span>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl font-light text-white leading-tight mb-6">
                  JV with <br />
                  <em className="italic font-medium text-brand-green">Al Maftol</em>
                </h2>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  Zoomlink has formed a strategic joint venture with Al Maftol to combine MEP/HVAC execution capability with distribution scale — creating a fully integrated offering for large commercial infrastructure projects across Saudi Arabia and Qatar.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { value: "2,850+", label: "Projects & Contracts" },
                    { value: "12 Yrs", label: "Al Maftol Legacy" },
                    { value: "KSA+QA", label: "Cross-Border" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <div className="font-display text-xl font-semibold text-brand-green">{stat.value}</div>
                      <div className="text-white/40 text-xs mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Supply Chain Synergy", desc: "Integrate specialised HVAC & MEP equipment into Zoomlink's B2B portfolio." },
                    { title: "Government Procurement", desc: "Access high-value government contracts through established technical credentials." },
                    { title: "Facility Management", desc: "Securing long-term maintenance contracts for institutional assets across KSA and Qatar." },
                    { title: "Cross-Border Scale", desc: "Single-source solutions combining contracting expertise with distribution across regions." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-green mt-2 flex-shrink-0" />
                      <div>
                        <span className="text-white text-sm font-medium">{item.title}</span>
                        <span className="text-white/45 text-sm"> — {item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Janoub products */}
        <JanoubSection />
      </main>
      <Footer />
    </>
  );
}
