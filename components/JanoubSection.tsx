import { ReactNode } from "react";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

interface Product {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  features: string[];
  keyFunctions?: string[];
  icon: ReactNode;
  heroImage: string;
  heroAlt: string;
  gallery: { url: string; alt: string }[];
}

const GateIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
    <rect x="3" y="8" width="15" height="25" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="22" y="8" width="15" height="25" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    <line x1="3" y1="20.5" x2="18" y2="20.5" stroke="currentColor" strokeWidth="1.5" />
    <line x1="22" y1="20.5" x2="37" y2="20.5" stroke="currentColor" strokeWidth="1.5" />
    <line x1="10.5" y1="8" x2="10.5" y2="33" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="29.5" y1="8" x2="29.5" y2="33" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
    <circle cx="18" cy="20.5" r="1.5" fill="currentColor" />
    <circle cx="22" cy="20.5" r="1.5" fill="currentColor" />
  </svg>
);

const AudioIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
    <rect x="5" y="5" width="30" height="30" rx="6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="20" cy="24" r="7" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="20" cy="24" r="3" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1" />
    <circle cx="20" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="20" cy="12" r="1" fill="currentColor" />
  </svg>
);

const SolarIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
    <rect x="3" y="13" width="34" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <line x1="3" y1="23" x2="37" y2="23" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
    <line x1="14.5" y1="13" x2="14.5" y2="33" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
    <line x1="25.5" y1="13" x2="25.5" y2="33" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
    <path d="M20 4V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M28 6.5L26 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M12 6.5L14 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const ElectricIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
    <rect x="5" y="3" width="30" height="34" rx="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M21 10L17 21H22.5L18 32L28 18H22L26 10H21Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <line x1="9" y1="10" x2="13" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="9" y1="15" x2="13" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="9" y1="20" x2="13" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const products: Product[] = [
  {
    title: "Automation Gate",
    category: "Security & Access Control",
    description: "Motorized, secure entry systems for automatic, hands-free, or remote-controlled access.",
    longDescription:
      "Automation gates are motorized, secure entry systems designed for automatic, hands-free, or remote-controlled access to residential and commercial properties. They feature motors, sensors, and remote controls — including smartphones, remotes, and keypads — to operate sliding or swing gates, enhancing both security and convenience.",
    features: [
      "Sliding & Swing Gate Systems",
      "Smartphone & Keypad Control",
      "Remote Control Operation",
      "Motor & Sensor Integration",
      "Hands-Free Automatic Access",
      "Enhanced Property Security",
    ],
    icon: <GateIcon />,
    heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=75",
    heroAlt: "Automated security gate system",
    gallery: [
      { url: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&w=400&q=75", alt: "Smart home automation control" },
      { url: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=400&q=75", alt: "Residential security entrance" },
      { url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=75", alt: "Commercial access gate" },
    ],
  },
  {
    title: "Audio System",
    category: "Sound & Entertainment",
    description: "Interconnected audio components for hi-fi listening, public address, and home entertainment.",
    longDescription:
      "An audio system is a collection of interconnected electronic components designed to record, process, or reproduce sound. Typically consisting of a source — such as a streaming app or CD player — an amplifier, and speakers, these systems are used for high-fidelity music listening, public address, or home entertainment installations.",
    features: [
      "Hi-Fi Stereo Systems",
      "Public Address (PA) Solutions",
      "Home Entertainment Setup",
      "Streaming & Source Integration",
      "Amplifier & Speaker Configuration",
      "Commercial & Residential Installations",
    ],
    keyFunctions: ["Sound System", "Stereo System", "Hi-Fi System", "Audio Setup", "Reproducer"],
    icon: <AudioIcon />,
    heroImage: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=800&q=75",
    heroAlt: "Professional audio speaker system",
    gallery: [
      { url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=75", alt: "Professional audio performance setup" },
      { url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=400&q=75", alt: "Audio mixing console" },
      { url: "https://images.unsplash.com/photo-1558618047-3c8e3870579c?auto=format&fit=crop&w=400&q=75", alt: "Hi-fi speaker arrangement" },
    ],
  },
  {
    title: "Solar Panel",
    category: "Renewable Energy",
    description: "Photovoltaic systems converting sunlight into clean electricity for any scale of installation.",
    longDescription:
      "A solar panel is a device that converts sunlight into electricity using multiple solar modules consisting of photovoltaic (PV) cells. PV cells are made of materials that produce excited electrons when exposed to light — these electrons flow through a circuit producing direct current electricity, which powers devices or is stored in batteries. Also known as solar cell panels or solar electric panels.",
    features: [
      "Photovoltaic (PV) Cell Technology",
      "Direct Current (DC) Generation",
      "Battery Storage Compatible",
      "Residential & Commercial Installations",
      "Multi-Module Panel Arrays",
      "Grid-Tied & Off-Grid Systems",
    ],
    icon: <SolarIcon />,
    heroImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=75",
    heroAlt: "Solar panel installation on rooftop",
    gallery: [
      { url: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=75", alt: "Large-scale solar farm installation" },
      { url: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&w=400&q=75", alt: "Rooftop solar panel array" },
      { url: "https://images.unsplash.com/photo-1545208624-ea3e491cf81f?auto=format&fit=crop&w=400&q=75", alt: "Solar energy system components" },
    ],
  },
  {
    title: "Electric Panel",
    category: "Electrical Distribution",
    description: "Central distribution panels managing power from utility lines through circuits to appliances.",
    longDescription:
      "An electrical panel — also known as a breaker box, load center, or service panel — is a metal enclosure serving as the central distribution point for electricity in a building. It manages power from the utility line and directs it through circuits to outlets and appliances, providing safety through circuit breakers that prevent overloads.",
    features: [
      "Safety Regulation via Circuit Breakers",
      "Power Distribution Management",
      "Main Breaker Control",
      "Individual Circuit Breakers",
      "Bus Bar Configuration",
      "Load Centre & Service Panel",
    ],
    keyFunctions: ["Safety Regulation", "Distribution", "Main Breaker", "Circuit Breakers", "Bus Bars"],
    icon: <ElectricIcon />,
    heroImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=75",
    heroAlt: "Electrical distribution panel",
    gallery: [
      { url: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=400&q=75", alt: "Electrical panel wiring installation" },
      { url: "https://images.unsplash.com/photo-1574087988499-b2d0bb03a33f?auto=format&fit=crop&w=400&q=75", alt: "Commercial switchboard panel" },
      { url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=75", alt: "Industrial electrical systems" },
    ],
  },
];

export default function JanoubSection() {
  return (
    <section id="janoub" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-brand-green" />
              <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                Strategic Merger
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-blue leading-tight">
              Janoub Enterprises <br />
              <em className="italic font-medium">Merged with Zoomlink</em>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-gray-400 text-sm leading-relaxed lg:text-right mb-3">
              Expanding our portfolio through the strategic merger with Janoub Enterprises — adding specialised technology and infrastructure products to our distribution network.
            </p>
            <div className="flex gap-3 lg:justify-end">
              {["4 Products", "Residential", "Commercial"].map((tag) => (
                <span key={tag} className="text-xs bg-[#f5f6fa] text-brand-blue font-semibold px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Product cards — 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <BlurFade key={index} delay={index * 0.1} inViewMargin="-50px">
            <div
              className="relative group border border-gray-100 rounded-2xl overflow-hidden hover:border-brand-blue/15 hover:shadow-[0_12px_50px_rgba(3,23,90,0.09)] transition-all duration-300 flex flex-col bg-white"
            >
              {/* Hero image */}
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={product.heroImage}
                  alt={product.heroAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold tracking-wider uppercase bg-white/15 backdrop-blur-sm text-white px-3 py-1 rounded-full border border-white/20">
                    {product.category}
                  </span>
                </div>

                {/* Icon */}
                <div className="absolute bottom-4 left-4 w-11 h-11 bg-white rounded-xl flex items-center justify-center text-brand-blue shadow-lg">
                  {product.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col flex-1">
                <h3 className="font-display text-2xl font-semibold text-brand-blue mb-2 leading-tight">
                  {product.title}
                </h3>
                <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">
                  {product.description}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {product.longDescription}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6">
                  {product.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0 mt-1.5" />
                      <span className="text-xs text-gray-600 leading-snug">{f}</span>
                    </div>
                  ))}
                </div>

                {/* Key functions (if applicable) */}
                {product.keyFunctions && (
                  <div className="mb-6 pb-6 border-b border-gray-100">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Key Functions
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.keyFunctions.map((fn, i) => (
                        <span key={i} className="text-xs bg-brand-blue/6 text-brand-blue font-medium px-2.5 py-1 rounded-lg">
                          {fn}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Gallery thumbnails */}
                <div className="mt-auto">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">Gallery</p>
                  <div className="flex gap-2">
                    {product.gallery.map((img, i) => (
                      <div key={i} className="relative flex-1 h-20 rounded-xl overflow-hidden border border-gray-100">
                        <Image
                          src={img.url}
                          alt={img.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 33vw, 16vw"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <BorderBeam size={160} duration={10} colorFrom="#0DA71E" colorTo="#03175a" borderWidth={1.5} delay={index * 2.5} />
            </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
