import Image from "next/image";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact — Zoomlink Trading Limited",
};

const contactDetails = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: "Email",
    value: "zoomlinktrd@gmail.com",
    href: "mailto:zoomlinktrd@gmail.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    label: "Headquarters",
    value: "Jeddah, Saudi Arabia — Western Region",
    href: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="17" r="1" fill="currentColor" />
      </svg>
    ),
    label: "Operations",
    value: "Jeddah · Makkah · Madinah · Al Baha",
    href: null,
  },
];

const offices = [
  { city: "Jeddah", type: "Headquarters", desc: "Main distribution hub, SAR 10M fleet expansion centre." },
  { city: "Makkah", type: "Distribution Centre", desc: "Regional HORECA fulfilment and cold-chain operations." },
  { city: "Madinah", type: "Distribution Centre", desc: "Last-mile routes serving 500+ institutional clients." },
  { city: "Al Baha", type: "Commercial Hub", desc: "Expanding commercial route execution operations." },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Get in Touch"
          title="Contact"
          titleAccent="Us"
          subtitle="Reach out to explore distribution partnerships, investment opportunities, or general enquiries."
          imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=75"
          imageAlt="Corporate headquarters building"
          breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Contact detail cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
              {contactDetails.map((detail, i) => (
                <div key={i} className="flex gap-4 p-5 bg-[#f5f6fa] rounded-2xl">
                  <div className="w-11 h-11 bg-brand-blue rounded-xl flex items-center justify-center text-white flex-shrink-0">
                    {detail.icon}
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">{detail.label}</p>
                    {detail.href ? (
                      <a href={detail.href} className="text-brand-blue text-sm font-medium hover:text-brand-green transition-colors">
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-brand-blue text-sm font-medium">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Offices + map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Office locations */}
              <div>
                <h3 className="font-display text-xl font-semibold text-brand-blue mb-5">Our Locations</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {offices.map((office, i) => (
                    <div key={i} className="border border-gray-100 rounded-xl p-4 hover:border-brand-blue/20 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-brand-blue text-sm">{office.city}</h4>
                        <span className="text-xs text-brand-green font-medium bg-brand-green/8 px-2 py-0.5 rounded-full">
                          {office.type}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs leading-relaxed">{office.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map image */}
              <div className="relative h-64 lg:h-auto rounded-2xl overflow-hidden min-h-[220px]">
                <Image
                  src="https://images.unsplash.com/photo-1580834341580-8c17a3a630ca?auto=format&fit=crop&w=800&q=75"
                  alt="Saudi Arabia Western Region"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-white font-semibold text-sm">Western Region, KSA</p>
                    <p className="text-white/60 text-xs mt-1">Jeddah · Makkah · Madinah · Al Baha</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
