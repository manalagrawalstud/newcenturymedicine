import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Certifications & Quality Standards | AYUSH & GMP Compliance",
  description: `Official regulatory certifications and licenses held by ${company.name}, including its Ministry of AYUSH manufacturing license and GMP-certified pharmaceutical facility in Indore.`,
  path: "/certifications",
});

export default function CertificationsPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Certifications", path: "/certifications" },
  ]);

  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="eyebrow">Trust, Safety & Regulatory Compliance</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-herb-900 dark:text-white">
            Standards of Trust & Compliance
          </h1>
          <p className="mt-4 text-base sm:text-lg text-herb-700 dark:text-herb-200 leading-relaxed">
            {company.name} manufactures all homeopathic formulations under AYUSH licensing and Good Manufacturing Practices (GMP) certified pharmaceutical standards in Indore, Madhya Pradesh.
          </p>
        </div>

        {/* 4 Pillars of Certification & Quality Grid from Website 1 */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {company.licenses.map((l, i) => (
            <div
              key={l.name}
              className="group flex flex-col justify-between rounded-3xl glass p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow border border-white/60 dark:border-white/10"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-herb-500 to-herbal-teal text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </span>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-herbal-teal dark:text-herbal-mint">
                      Standard #{i + 1}
                    </span>
                    <h2 className="text-lg font-bold text-herb-900 dark:text-white">{l.name}</h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-herb-700 dark:text-herb-300">
                  {l.description}
                </p>

                <div className="mt-5 rounded-xl bg-herb-50/70 dark:bg-black/20 p-3 border border-herb-200/50 dark:border-white/5">
                  <span className="text-[11px] font-semibold text-herb-500 dark:text-herb-400 uppercase tracking-wider block">
                    Verification Standard / Framework:
                  </span>
                  <span className="text-xs font-bold text-herb-900 dark:text-white mt-0.5 block">
                    {l.number}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-sand/70 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs font-medium text-herb-600 dark:text-herb-400">
                  Certified & Inspected Unit
                </span>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-herbal-teal hover:underline dark:text-herbal-mint"
                >
                  Request Documentation Copy →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Notice Box */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-3xl border border-herb-200 bg-herb-50 p-6 sm:p-8 dark:border-herb-800/80 dark:bg-herb-950/40">
          <span className="rounded-xl bg-white p-2 shadow-sm dark:bg-white/95 shrink-0">
            <Image src="/logo.png" alt={`${company.name} logo`} width={110} height={40} className="h-8 w-auto" />
          </span>
          <div className="text-xs sm:text-sm leading-relaxed text-herb-700 dark:text-herb-300">
            <h3 className="font-bold text-herb-900 dark:text-white text-base mb-1">
              Official Regulatory Compliance
            </h3>
            <p>
              The certifications shown reflect official manufacturing standards authorized for {company.name}. Batch test reports, certificates of analysis (CoA), and AYUSH manufacturing copies are readily provided to licensed retailers, chemists, distributors, and registered physicians upon commercial inquiry.
            </p>
          </div>
          <a
            href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
              "Hello New Century Medicine, I would like to request batch certificate / license documentation."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs shrink-0 self-start sm:self-auto"
          >
            Request Batch Certificate
          </a>
        </div>
      </div>
    </section>
  );
}
