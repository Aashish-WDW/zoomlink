import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

interface Project {
  category: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  metric?: string;
  accent?: "blue" | "green";
  imageUrl: string;
  imageAlt: string;
}

const projects: Project[] = [
  {
    category: "Corporate Overview",
    title: "Strategic Industrial Scale-Up",
    subtitle: "Executive Summary",
    metric: "SAR 14M",
    description:
      "Zoomlink is a proven 12-year B2B distribution engine in Jeddah, scaling to a SAR 14M industrial platform combining a high-velocity wholesale network and integrated manufacturing.",
    features: ["12-Year Operational Legacy", "Structural Margin Capture", "High-Velocity Distribution"],
    accent: "green",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Industrial warehouse and logistics facility",
  },
  {
    category: "Core Business",
    title: "B2B Wholesale Distributor",
    subtitle: "Proven Operational Engine",
    description:
      "Established 12-year B2B distribution engine in Jeddah, serving as a critical link in the Western Region's supply chain with deep institutional relationships.",
    features: ["500+ Active HORECA Accounts", "Owned Logistics Infrastructure", "Western Region Dominance"],
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Delivery trucks and fleet management",
  },
  {
    category: "Exclusive Partnership",
    title: "Al Watania Distribution",
    subtitle: "Exclusive Regional Rights",
    description:
      "Zoomlink holds exclusive regional distribution rights for Al Watania, the Middle East's largest poultry producer — securing high-volume supply chain stability.",
    features: ["Exclusive Regional Rights", "Strategic Market Alignment", "High-Volume Supply Security"],
    accent: "green",
    imageUrl: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Food distribution and poultry products",
  },
  {
    category: "Operations",
    title: "Operational Scale",
    subtitle: "High-Velocity Distribution",
    description:
      "Leveraging robust logistics and a deep regional footprint to deliver premium FMCG products across the Western Region's critical corridors — Jeddah, Makkah, and Madinah.",
    features: ["High-Throughput Warehousing", "Optimized Cold-Chain Fleet", "500+ Institutional Accounts"],
    imageUrl: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Distribution center and warehouse operations",
  },
  {
    category: "Growth Initiative",
    title: "SAR 10M Scaling Project",
    subtitle: "Expanding Core Distribution",
    metric: "SAR 10M",
    description:
      "Capital investment scaling our proven distribution platform — improving sourcing and last-mile delivery to secure market leadership in the Western Region.",
    features: ["Fleet Expansion", "Route-Based Commercial Execution — Jeddah & Al Baha", "Inventory Depth", "Operational Resilience"],
    accent: "green",
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Truck fleet and transport logistics",
  },
  {
    category: "Logistics",
    title: "Last-Mile Fleet Expansion",
    subtitle: "Fleet Growth Initiative",
    description:
      "Aggressive expansion of owned last-mile delivery fleet — eliminating third-party logistics dependencies and ensuring 100% cold-chain integrity for frozen goods.",
    features: ["+40% Fleet Capacity", "12 New Distribution Routes", "100% Cold-Chain Integrity"],
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Last-mile delivery trucks on highway",
  },
  {
    category: "Inventory",
    title: "Scaling High-Velocity Categories",
    subtitle: "Inventory Depth Strategy",
    description:
      "Strategic expansion of SAR 9.5M master inventory to ensure supply reliability for 500+ HORECA accounts and capture greater market share in the Western Region.",
    features: ["Frozen Essentials — Al Watania Poultry", "High-Velocity FMCG Trade", "Dry Goods & Staples"],
    accent: "green",
    imageUrl: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Warehouse inventory and shelving",
  },
];

export default function CurrentProjects() {
  return (
    <section id="projects" className="py-24 bg-[#f5f6fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-brand-green" />
              <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                Current Operations
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-blue leading-tight">
              Proven <em className="italic font-medium">Projects</em>
            </h2>
          </div>
          <p className="text-gray-400 max-w-xs text-sm leading-relaxed sm:text-right">
            Operational initiatives driving growth across the Western Region of Saudi Arabia.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <BlurFade key={index} delay={index * 0.08} inViewMargin="-60px">
            <div
              className={`relative bg-white rounded-2xl overflow-hidden border-l-[3px] ${
                project.accent === "green" ? "border-brand-green" : "border-brand-blue"
              } hover:shadow-[0_8px_40px_rgba(3,23,90,0.09)] transition-shadow duration-300`}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className={`text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full backdrop-blur-sm ${
                      project.accent === "green"
                        ? "bg-brand-green/80 text-white"
                        : "bg-brand-blue/80 text-white"
                    }`}
                  >
                    {project.category}
                  </span>
                </div>
                {project.metric && (
                  <div className="absolute top-4 right-4">
                    <span className="font-display text-xl font-semibold text-white bg-black/40 backdrop-blur-sm px-3 py-1 rounded-lg">
                      {project.metric}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-7">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1.5">
                  {project.subtitle}
                </p>
                <h3 className="font-display text-2xl font-semibold text-brand-blue mb-3 leading-tight">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>
                <div className="space-y-2 pt-4 border-t border-gray-100">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <BorderBeam
                size={180}
                duration={10}
                colorFrom="#0DA71E"
                colorTo="#03175a"
                borderWidth={1.5}
                delay={index * 2}
              />
            </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
