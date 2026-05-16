import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

interface Metric {
  value: string;
  label: string;
}

interface GalleryImage {
  url: string;
  alt: string;
}

interface UpcomingProject {
  title: string;
  subtitle: string;
  description: string;
  metrics: Metric[];
  features: string[];
  highlight?: string;
  heroImage: string;
  heroImageAlt: string;
  gallery: GalleryImage[];
  icon: React.ReactNode;
}

const WaterIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
    <path
      d="M20 6C20 6 8 18 8 26C8 32.627 13.373 38 20 38C26.627 38 32 32.627 32 26C32 18 20 6 20 6Z"
      stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
    />
    <path d="M14 28C14 28 15 32 20 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const PetrolIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
    <rect x="6" y="14" width="20" height="22" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6 22H26M14 14V8H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M26 20L32 18V28C32 30.2 30.2 32 28 32H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const JVIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
    <rect x="4" y="4" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <rect x="22" y="4" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <rect x="13" y="22" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M11 18V22M29 18V22M20 18V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const projects: UpcomingProject[] = [
  {
    title: "Zoom Water",
    subtitle: "SAR 4.5M Vertical Integration",
    description:
      "A strategic vertical integration layer built on Zoomlink's established SAR 9.5M distribution platform. By internalizing manufacturing, we capture structural margins and multiply route density across our existing B2B network.",
    metrics: [
      { value: "16,000", label: "BPH Output" },
      { value: "2M+", label: "Cartons / Year" },
      { value: "SAR 7.5M", label: "Annual Net Profit" },
    ],
    features: [
      "Manufacturing Autonomy",
      "Structural Margin Capture",
      "Route Density Multiplication",
      "High-Durability PET Packaging",
    ],
    highlight: "SAR 7.5M Projected Annual Net Profit",
    heroImage: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1200&q=75",
    heroImageAlt: "Water production and manufacturing facility",
    gallery: [
      { url: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=600&q=75", alt: "Water bottles on production line" },
      { url: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=600&q=75", alt: "Water bottle packaging" },
      { url: "https://images.unsplash.com/photo-1534531173927-aeb928d54385?auto=format&fit=crop&w=600&q=75", alt: "Industrial water production" },
    ],
    icon: <WaterIcon />,
  },
  {
    title: "Zoom Petrol Stations",
    subtitle: "Strategic Footprint Expansion",
    description:
      "Creating high-traffic distribution nodes that strengthen Zoomlink's retail-wholesale network. Stations are strategically positioned as logistics micro-hubs for last-mile delivery and click-and-collect services.",
    metrics: [
      { value: "Multi", label: "Location Network" },
      { value: "Micro", label: "Hub Efficiency" },
      { value: "C&C", label: "Click-and-Collect" },
    ],
    features: [
      "High-Traffic Distribution Nodes",
      "Retail-Wholesale Synergy",
      "Regional Footprint Growth",
      "Logistics Optimization — Micro-Hub Efficiency",
      "Last-Mile Delivery Speed via Regional Micro-Hubs",
      "Click-and-Collect Integration",
    ],
    heroImage: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=1200&q=75",
    heroImageAlt: "Petrol station and fuel distribution",
    gallery: [
      { url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=75", alt: "Logistics and distribution hub" },
      { url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=75", alt: "Warehouse micro-hub operations" },
    ],
    icon: <PetrolIcon />,
  },
  {
    title: "JV with Al Maftol",
    subtitle: "MEP/HVAC Strategic Integration",
    description:
      "A joint venture combining Al Maftol's MEP/HVAC execution capability with Zoomlink's distribution scale — creating a fully integrated service model for large commercial infrastructure projects across KSA and Qatar.",
    metrics: [
      { value: "2,850+", label: "Projects & Contracts" },
      { value: "KSA+QA", label: "Cross-Border Scale" },
      { value: "12 Yrs", label: "Al Maftol Legacy" },
    ],
    features: [
      "Supply Chain Synergy — HVAC & MEP Equipment Integration",
      "Technical Distribution & Project Procurement",
      "Vertical Service Model",
      "Government Procurement Access",
      "Facility Management Contracts",
      "Commercial Infrastructure Delivery",
      "Market Expansion — Cross-Border Scale (KSA & Qatar)",
      "Integrated Service Delivery",
      "Institutional Dominance",
    ],
    heroImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=75",
    heroImageAlt: "Construction and infrastructure project site",
    gallery: [
      { url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=75", alt: "HVAC and industrial systems" },
      { url: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=75", alt: "MEP equipment and infrastructure" },
      { url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=600&q=75", alt: "Commercial building project" },
    ],
    icon: <JVIcon />,
  },
];

export default function UpcomingProjects() {
  return (
    <section id="upcoming" className="py-24 bg-brand-blue relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="upcoming-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#upcoming-grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Projects */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <BlurFade key={index} delay={index * 0.12} inViewMargin="-60px">
            <div
              className="relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-brand-green/30 transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Hero image */}
                <div className="relative lg:col-span-2 h-64 lg:h-auto min-h-[260px]">
                  <Image
                    src={project.heroImage}
                    alt={project.heroImageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/50 lg:block hidden" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden" />
                  {/* Icon overlay */}
                  <div className="absolute top-5 left-5 w-12 h-12 rounded-xl bg-brand-green/20 border border-brand-green/30 flex items-center justify-center text-brand-green">
                    {project.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3 p-7 lg:p-9 flex flex-col">
                  <div className="mb-5">
                    <p className="text-brand-green text-xs font-semibold tracking-widest uppercase mb-1">
                      {project.subtitle}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {project.title}
                    </h3>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-5 pb-5 border-b border-white/10">
                    {project.metrics.map((metric, i) => (
                      <div key={i}>
                        <div className="font-display text-xl font-semibold text-brand-green leading-tight">
                          {metric.value}
                        </div>
                        <div className="text-white/35 text-xs mt-0.5">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <p className="text-white/55 text-sm leading-relaxed mb-5">{project.description}</p>

                  {/* Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mb-5">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" />
                        <span className="text-white/65 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Gallery thumbnails */}
                  <div className="flex gap-2 mt-auto">
                    {project.gallery.map((img, i) => (
                      <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden border border-white/10">
                        <Image
                          src={img.url}
                          alt={img.alt}
                          fill
                          className="object-cover opacity-70 hover:opacity-100 transition-opacity"
                          sizes="64px"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Highlight */}
                  {project.highlight && (
                    <div className="mt-4 bg-brand-green/12 border border-brand-green/25 rounded-xl px-4 py-2.5 text-center">
                      <span className="text-brand-green text-sm font-semibold">{project.highlight}</span>
                    </div>
                  )}
                </div>
              </div>
              <BorderBeam size={200} duration={14} colorFrom="#0DA71E" colorTo="#ffffff" borderWidth={1} delay={index * 3} />
            </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
