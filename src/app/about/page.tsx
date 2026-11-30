import type { Metadata } from "next";
import Link from "next/link";
import LocationMap from "@/components/LocationMap";
import { company } from "@/lib/company";
import { products, categories } from "@/lib/products";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Classical Standards & GMP Manufacturing",
  description:
    "Learn about New Century Medicine (NCM), an AYUSH-licensed and GMP-certified homeopathic medicine manufacturer in Indore, Madhya Pradesh, producing standardized remedies since 2005.",
  path: "/about",
});

export default function AboutPage() {
  const stats = [
    { value: `${products.length}+`, label: "Specialist Formulations" },
    { value: `${categories.length}`, label: "Care Categories" },
    { value: "GMP", label: "Certified Unit" },
    { value: `Est. ${company.established}`, label: "Indore, MP" },
  ];

  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Page Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-herb-50 to-cream dark:from-[#07120a] dark:to-[#09140c]">
        <div className="absolute inset-0 -z-10 animate-gradient-pan bg-mesh-herb" style={{ backgroundSize: "180% 180%" }} />
        <div className="container-page py-16 sm:py-20 animate-fade-up">
          <p className="eyebrow">Pioneering Natural Healthcare Since 2005</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-tight text-herb-900 dark:text-white sm:text-5xl">
            {company.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-herb-700 dark:text-herb-200 leading-relaxed">
            {company.about}
          </p>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-3 items-start">
          <div className="prose-soft lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-herb-900 dark:text-white">Who We Are</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-herb-800 dark:text-herb-200">
                At <strong>New Century Medicine</strong>, we bridge the discipline of classical homeopathic pharmacopoeias with modern pharmaceutical manufacturing standards. Operating from Indore, Madhya Pradesh since {company.established}, our facility adheres strictly to Good Manufacturing Practices (GMP) and AYUSH licensing to produce standardized, potent, and safe formulations.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-herb-800 dark:text-herb-200">
                Our portfolio spans over 15 proprietary and classical formulations catering to liver care, pediatric deworming, digestive relief, bone and joint healing, women&apos;s healthcare, vitiligo management, and hair loss control.
              </p>
            </div>

            <div className="pt-6 border-t border-sand/60 dark:border-white/10">
              <h2 className="text-2xl font-bold text-herb-900 dark:text-white">Our Manufacturing Philosophy</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl glass p-5">
                  <h3 className="text-sm font-bold text-herbal-teal dark:text-herbal-mint">1. Pharmacopoeial Raw Materials</h3>
                  <p className="mt-1.5 text-xs text-herb-700 dark:text-herb-300 leading-relaxed">
                    Botanical mother tinctures and mineral precursor salts are verified for chemical purity, authenticated, and prepared strictly adhering to HPI standards.
                  </p>
                </div>
                <div className="rounded-2xl glass p-5">
                  <h3 className="text-sm font-bold text-herbal-teal dark:text-herbal-mint">2. Precise Succussion & Potentization</h3>
                  <p className="mt-1.5 text-xs text-herb-700 dark:text-herb-300 leading-relaxed">
                    Each dilution step adheres strictly to Hahnemannian succussion mechanics, ensuring reproducible medicinal energy and batch-to-batch consistency.
                  </p>
                </div>
                <div className="rounded-2xl glass p-5">
                  <h3 className="text-sm font-bold text-herbal-teal dark:text-herbal-mint">3. Controlled Clean Environment</h3>
                  <p className="mt-1.5 text-xs text-herb-700 dark:text-herb-300 leading-relaxed">
                    Produced inside a specialized clean-room facility in Indore with airlock filters, preventing cross-contamination during manufacturing and bottling.
                  </p>
                </div>
                <div className="rounded-2xl glass p-5">
                  <h3 className="text-sm font-bold text-herbal-teal dark:text-herbal-mint">4. Light-Resistant Amber Packaging</h3>
                  <p className="mt-1.5 text-xs text-herb-700 dark:text-herb-300 leading-relaxed">
                    Finished drops and syrups are sealed inside amber pharmaceutical glass with airtight tamper-evident caps to preserve bio-potency.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-sand/60 dark:border-white/10">
              <h2 className="text-2xl font-bold text-herb-900 dark:text-white">Physician Guided Care</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-herb-800 dark:text-herb-200">
                While our medicines are non-toxic, gentle, and non-habit forming, we advocate responsible usage under the guidance of registered homeopathic practitioners. We work closely with clinical doctors, hospitals, and dispensaries across India to ensure our formulations serve real clinical needs.
              </p>
            </div>
          </div>

          {/* Aside Highlights */}
          <aside className="space-y-6">
            <div className="rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              <h3 className="text-xs font-bold uppercase tracking-wider text-herb-500 dark:text-herb-400">At a Glance</h3>
              <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl bg-herb-50/60 dark:bg-black/20 p-3">
                    <div className="text-xl sm:text-2xl font-extrabold text-herb-800 dark:text-herbal-mint">{s.value}</div>
                    <div className="mt-1 text-[11px] font-semibold text-herb-600 dark:text-herb-400">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              <h3 className="text-xs font-bold uppercase tracking-wider text-herb-500 dark:text-herb-400">Commercial Desk</h3>
              <address className="mt-4 space-y-2 text-xs sm:text-sm not-italic text-herb-700 dark:text-herb-200">
                <p><strong>Head Office:</strong> {company.headOffice.full}</p>
                <p><strong>Factory:</strong> {company.manufacturingFacility.full}</p>
                <p><strong>Hours:</strong> {company.businessHours}</p>
                <p><a className="hover:underline text-herbal-teal" href={`mailto:${company.email}`}>{company.email}</a></p>
                <p>
                  <a className="hover:underline text-herbal-teal" href={`https://wa.me/${company.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                    WhatsApp: {company.whatsapp}
                  </a>
                </p>
              </address>
              <Link href="/contact" className="btn-primary mt-5 w-full text-xs">
                Contact Commercial Desk
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Embedded Location Component */}
      <section className="section pt-0">
        <div className="container-page">
          <LocationMap />
        </div>
      </section>
    </>
  );
}
