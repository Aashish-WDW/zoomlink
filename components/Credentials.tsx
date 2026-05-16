"use client";

import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";

interface Credential {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  date: string;
  certNumber?: string;
  validUntil?: string;
  file: string;
  type: "pdf" | "image";
}

const credentials: Credential[] = [
  {
    id: "iso",
    title: "ISO 9001:2015",
    subtitle: "Quality Management System",
    issuer: "Global Standard Certification",
    date: "10 Apr 2026",
    validUntil: "09 Apr 2029",
    certNumber: "IN-GSCERT-2026-04-035",
    file: "/certificates/iso-9001.pdf",
    type: "pdf",
  },
  {
    id: "misa",
    title: "MISA Registration",
    subtitle: "Saudi Investment Authority",
    issuer: "Invest Saudi (MISA)",
    date: "01 Dec 2024",
    certNumber: "114074605342319",
    file: "/certificates/misa-registration.pdf",
    type: "pdf",
  },
  {
    id: "udyam",
    title: "Udyam Registration",
    subtitle: "MSME Enterprise Certificate",
    issuer: "Ministry of MSME, India",
    date: "09 Apr 2026",
    certNumber: "UDYAM-DL-03-0078550",
    file: "/certificates/udyam-registration.pdf",
    type: "pdf",
  },
  {
    id: "iban",
    title: "IBAN Certificate",
    subtitle: "Certified Bank Account",
    issuer: "Al Rajhi Bank",
    date: "25 Jan 2026",
    certNumber: "Ref. 44713127",
    file: "/certificates/iban-letter.jpeg",
    type: "image",
  },
  {
    id: "address",
    title: "Address Proof",
    subtitle: "National Address Certificate",
    issuer: "Saudi Post (SPL)",
    date: "22 Jan 2026",
    certNumber: "1079333235",
    file: "/certificates/address-proof.jpeg",
    type: "image",
  },
  {
    id: "delhi",
    title: "Establishment Certificate",
    subtitle: "Commercial Registration",
    issuer: "Dept. of Labour, Delhi",
    date: "09 Apr 2026",
    certNumber: "2026030867",
    file: "/certificates/delhi-establishment.pdf",
    type: "pdf",
  },
];

const VerifiedIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5">
    <path
      d="M10 1.667l2.025 2.916 3.475-.225-.225 3.475L18.191 10l-2.916 2.025.225 3.475-3.475-.225L10 18.333l-2.025-2.916-3.475.225.225-3.475L1.809 10l2.916-2.025-.225-3.475 3.475.225L10 1.667z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ExternalIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3">
    <path d="M7 3H3a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1V9M9 2h5v5M14 2L8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Credentials() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-px bg-brand-green" />
          <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
            Verified Credentials
          </span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-blue leading-tight max-w-xl">
            Certifications &amp; <em className="italic font-medium">Registrations</em>
          </h2>
          <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
            Officially registered across India and Saudi Arabia with verified quality, trade, and banking credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {credentials.map((cert, i) => (
            <BlurFade key={cert.id} delay={i * 0.07} inViewMargin="-40px">
              <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-[0_8px_32px_rgba(3,23,90,0.09)] hover:border-brand-blue/10 transition-all duration-300 flex flex-col">
                {/* Document viewer */}
                <div className="relative bg-[#f8f9fb] border-b border-gray-100 overflow-hidden" style={{ height: "340px" }}>
                  {cert.type === "image" ? (
                    <Image
                      src={cert.file}
                      alt={cert.title}
                      fill
                      className="object-contain p-3"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                  ) : (
                    <iframe
                      src={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                      className="absolute border-0 pointer-events-none"
                      style={{ top: 0, left: 0, width: "calc(100% + 20px)", height: "calc(100% + 20px)" }}
                      title={cert.title}
                    />
                  )}
                  {/* Subtle gradient overlay at bottom to blend into card */}
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#f8f9fb] to-transparent pointer-events-none" />
                </div>

                {/* Info footer */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-display font-semibold text-brand-blue text-[0.95rem] leading-tight">
                        {cert.title}
                      </h3>
                      <p className="text-gray-400 text-xs mt-0.5">{cert.subtitle}</p>
                    </div>
                    <span className="flex-shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-green bg-brand-green/10 px-2.5 py-1 rounded-full">
                      <VerifiedIcon />
                      Active
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-4">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Issued by</p>
                      <p className="text-xs font-medium text-gray-700 leading-tight">{cert.issuer}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Issue Date</p>
                      <p className="text-xs font-medium text-gray-700">{cert.date}</p>
                    </div>
                    {cert.validUntil && (
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Valid Until</p>
                        <p className="text-xs font-medium text-gray-700">{cert.validUntil}</p>
                      </div>
                    )}
                    {cert.certNumber && (
                      <div className={cert.validUntil ? "" : "col-span-2"}>
                        <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Certificate No.</p>
                        <p className="text-xs font-mono text-gray-500 truncate">{cert.certNumber}</p>
                      </div>
                    )}
                  </div>

                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 text-brand-blue text-xs font-semibold hover:text-brand-green transition-colors group-hover:gap-2.5 duration-200"
                  >
                    View Full Certificate
                    <ExternalIcon />
                  </a>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
