import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "About — Zoomlink Trading Limited",
  description:
    "12 years of B2B distribution excellence across Jeddah, Makkah, and Madinah — scaling to a SAR 14M industrial platform under Saudi Vision 2030.",
};
import PageHero from "@/components/PageHero";
import Credentials from "@/components/Credentials";
import Footer from "@/components/Footer";

const SaudiFlag = () => (
  <svg viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="900" height="600" fill="#006c35" />
    <text
      x="450"
      y="255"
      textAnchor="middle"
      fontSize="110"
      fill="white"
      fontFamily="'Amiri', 'Scheherazade New', serif"
    >
      لا إله إلا الله
    </text>
    <text
      x="450"
      y="365"
      textAnchor="middle"
      fontSize="110"
      fill="white"
      fontFamily="'Amiri', 'Scheherazade New', serif"
    >
      محمد رسول الله
    </text>
    <line x1="250" y1="430" x2="660" y2="430" stroke="white" strokeWidth="18" strokeLinecap="round" />
    <path d="M250 430 L285 400 L285 460 Z" fill="white" />
    <path d="M660 430 Q690 420 700 430 Q690 440 660 430 Z" fill="white" />
  </svg>
);

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Our Story"
          title="About"
          titleAccent="Zoomlink"
          subtitle="A proven 12-year B2B distribution engine scaling to a SAR 14M industrial platform across Saudi Arabia's Western Region."
          imageUrl="https://images.unsplash.com/photo-1580834341580-8c17a3a630ca?auto=format&fit=crop&w=1600&q=75"
          imageAlt="Riyadh, Saudi Arabia cityscape"
          breadcrumbs={[{ label: "About", href: "/about" }]}
        />

        {/* Company stats */}
        <section className="py-14 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                {
                  value: "500+", label: "HORECA Accounts",
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M8 10h2M14 10h2M8 14h2M14 14h2M10 21v-4h4v4" /></svg>,
                },
                {
                  value: "SAR 14M", label: "Platform Scale",
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>,
                },
                {
                  value: "12 Years", label: "Operational Legacy",
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></svg>,
                },
                {
                  value: "3 Cities", label: "Western Region",
                  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>,
                },
              ].map((stat) => (
                <div key={stat.label} className="text-center py-6 px-4 rounded-2xl bg-[#f5f6fa]">
                  <div className="flex justify-center mb-2 text-brand-green">{stat.icon}</div>
                  <div className="font-display text-3xl font-semibold text-brand-blue leading-none">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-xs mt-1.5 tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company story */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-px bg-brand-green" />
                  <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                    Who We Are
                  </span>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-blue leading-tight mb-6">
                  Built on the <em className="italic font-medium">Western Region</em>
                </h2>
                <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                  <p>
                    Zoomlink Trading Limited is a proven 12-year B2B distribution engine headquartered in Jeddah, serving as a critical supply chain link across the Western Region of Saudi Arabia. Our core operations span Jeddah, Makkah, and Madinah — the Kingdom&apos;s most commercially significant cities.
                  </p>
                  <p>
                    We hold exclusive regional distribution rights for Al Watania, the Middle East&apos;s largest poultry producer, and operate an owned fleet of vehicles optimised for cold-chain integrity and high-density route execution.
                  </p>
                  <p>
                    Today, Zoomlink is scaling beyond distribution into manufacturing and infrastructure — through the Zoom Water project, Zoom Petrol Stations, and a joint venture with Al Maftol for MEP/HVAC commercial infrastructure.
                  </p>
                </div>

                {/* Saudi flag badge */}
                <div className="flex items-center gap-4 mt-8 p-4 bg-[#f5f6fa] rounded-xl">
                  <div className="w-14 h-9 rounded overflow-hidden flex-shrink-0 border border-white shadow-sm">
                    <SaudiFlag />
                  </div>
                  <div>
                    <p className="text-brand-blue text-sm font-semibold">Kingdom of Saudi Arabia</p>
                    <p className="text-gray-400 text-xs">Western Region — Jeddah, Makkah, Madinah</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 h-96">
                <div className="relative rounded-2xl overflow-hidden row-span-2">
                  <Image
                    src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=75"
                    alt="Zoomlink distribution center"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=75"
                    alt="Zoomlink delivery fleet"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=600&q=75"
                    alt="FMCG food distribution"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Saudi Arabia article */}
        <section className="py-20 bg-[#f5f6fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px bg-brand-green" />
              <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                The Macro Story
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-blue leading-tight mb-14 max-w-2xl">
              The Saudi Arabia <em className="italic font-medium">Opportunity</em>
            </h2>

            {/* Pull quote with flag */}
            <div className="bg-brand-blue rounded-2xl p-10 mb-12 relative overflow-hidden">
              {/* Saudi flag top-right */}
              <div className="absolute top-5 right-5 w-16 h-10 rounded overflow-hidden opacity-60">
                <SaudiFlag />
              </div>
              <div className="absolute top-0 right-0 w-48 h-48 opacity-5">
                <svg viewBox="0 0 100 100" fill="white">
                  <path d="M0 0 Q50 0 50 50 Q50 100 100 100 L100 0 Z" />
                </svg>
              </div>
              <div className="relative z-10 max-w-3xl">
                <div className="font-display text-5xl text-brand-green mb-4 leading-none">&ldquo;</div>
                <p className="font-display text-2xl sm:text-3xl font-light text-white leading-relaxed italic">
                  Saudi Arabia represents more than just a market. It represents a future in the making.
                </p>
                <p className="text-white/50 text-sm mt-4">
                  — Saudi Vision 2030 Investment Landscape Analysis
                </p>
              </div>
            </div>

            {/* Article with images */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 space-y-5 text-gray-600 leading-relaxed text-[0.95rem]">
                <p>
                  Saudi Arabia stands at the threshold of one of the most remarkable economic transformations of the twenty-first century. For decades, the global perception of the Kingdom was shaped largely by its vast oil reserves. However, the story of modern Saudi Arabia is no longer limited to oil — today, the Kingdom is undergoing an ambitious and historic transformation that is redefining its economy, infrastructure, and global position.
                </p>

                {/* Inline image 1 — Riyadh cityscape */}
                <div className="relative h-64 rounded-2xl overflow-hidden my-6">
                  <Image
                    src="https://images.unsplash.com/photo-1580834341580-8c17a3a630ca?auto=format&fit=crop&w=1200&q=75"
                    alt="Riyadh Saudi Arabia modern cityscape"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 65vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-3.5 rounded-sm overflow-hidden flex-shrink-0">
                        <SaudiFlag />
                      </div>
                      <p className="text-white text-xs">Riyadh — Saudi Arabia&apos;s ambitious urban transformation</p>
                    </div>
                  </div>
                </div>

                <p>
                  At the heart of this transformation lies the visionary national strategy known as{" "}
                  <strong className="text-brand-blue font-semibold">Saudi Vision 2030</strong>, launched under the leadership of Mohammed bin Salman. This long-term development plan is designed to diversify the economy, reduce dependence on oil, and build a dynamic, sustainable future.
                </p>
                <p>
                  Unlike many Gulf countries that have already reached a stage of near-complete urban development, Saudi Arabia presents a unique landscape of opportunity. Nations such as the UAE, Qatar, and Bahrain have established themselves as mature economic hubs — their markets are relatively saturated. In contrast, the Kingdom offers something fundamentally different:{" "}
                  <em className="text-brand-blue font-medium not-italic">
                    scale, space, resources, and an ambitious national vision still in the process of being built.
                  </em>
                </p>

                {/* Inline image 2 — infrastructure */}
                <div className="relative h-64 rounded-2xl overflow-hidden my-6">
                  <Image
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=75"
                    alt="Saudi Arabia infrastructure and construction projects"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 65vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-3.5 rounded-sm overflow-hidden flex-shrink-0">
                        <SaudiFlag />
                      </div>
                      <p className="text-white text-xs">Hundreds of billions invested in Saudi infrastructure</p>
                    </div>
                  </div>
                </div>

                <p>
                  As part of Vision 2030, the government is investing hundreds of billions of dollars into infrastructure, industrial zones, smart cities, transportation networks, tourism hubs, and technology ecosystems. Massive mega-projects such as NEOM and The Line symbolize the scale of Saudi Arabia&apos;s ambition.
                </p>
                <p>
                  The Kingdom is actively encouraging foreign investment through regulatory reforms, special economic zones, tax incentives, and simplified business regulations. International investors recognise that entering the Saudi market today is similar to entering emerging global economies decades ago, when opportunities were vast and competition was still forming.
                </p>
                <p className="text-brand-blue font-medium">
                  For entrepreneurs, investors, and global companies seeking the next frontier of economic expansion, Saudi Arabia represents more than just a market — it represents a future in the making. Those who participate early will not only witness history being written, they will help shape it.
                </p>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-4 space-y-5">
                <div className="sticky top-28">
                  {/* Flag card */}
                  <div className="bg-brand-blue rounded-2xl overflow-hidden mb-6">
                    <div className="aspect-[3/2]">
                      <SaudiFlag />
                    </div>
                    <div className="p-4">
                      <p className="text-white text-sm font-semibold">🇸🇦 Kingdom of Saudi Arabia</p>
                      <p className="text-white/50 text-xs mt-1">Vision 2030 — Economic Diversification</p>
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-brand-blue mb-3">
                    Key Economic Drivers
                  </h3>
                  <div className="w-10 h-0.5 bg-brand-green mb-5" />
                  {[
                    { label: "Vision 2030 Investment", value: "$1T+" },
                    { label: "Non-Oil GDP Target", value: "50%" },
                    { label: "Youth Population", value: "70%" },
                    { label: "Tourism Target (2030)", value: "100M visits" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-gray-500 text-sm">{item.label}</span>
                      <span className="font-display font-semibold text-brand-blue text-lg">
                        {item.value}
                      </span>
                    </div>
                  ))}

                  <div className="mt-6 relative h-48 rounded-xl overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=75"
                      alt="Saudi Arabia supply chain development"
                      fill
                      className="object-cover"
                      sizes="30vw"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute bottom-4 left-4">
                      <p className="text-white text-xs font-semibold">Supply Chain Infrastructure</p>
                      <p className="text-white/60 text-xs">Western Region Expansion</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Credentials />
      </main>
      <Footer />
    </>
  );
}
