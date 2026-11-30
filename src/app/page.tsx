import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import BrandVideoHero from "@/components/BrandVideoHero";
import LocationMap from "@/components/LocationMap";
import AmazonIcon from "@/components/AmazonIcon";
import { products } from "@/lib/products";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const featured = products.slice(0, 8);

const manufacturingPillars = [
  {
    title: "Standardized Potencies",
    desc: "Precise succussion and dilution adhering strictly to official homeopathic pharmacopoeial guidelines.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    ),
    color: "from-herb-500 to-herbal-teal",
  },
  {
    title: "Quality Control Verification",
    desc: "Botanicals, mineral salts, and finished amber packaging undergo rigorous laboratory testing for purity and safety.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    ),
    color: "from-herbal-teal to-brand-blue",
  },
  {
    title: "Practitioner Guided Care",
    desc: "Trusted by registered homeopathic doctors, clinicians, and authorized retail chemists across India.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    ),
    color: "from-gold-400 to-gold-600",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${company.url}/#organization`,
        name: company.name,
        alternateName: company.shortName,
        url: company.url,
        logo: `${company.url}/logo.png`,
        image: `${company.url}/logo.png`,
        description: company.about,
        foundingDate: company.established,
        email: company.email,
        telephone: company.whatsapp,
        address: {
          "@type": "PostalAddress",
          streetAddress: company.headOffice.line1,
          addressLocality: company.headOffice.city,
          addressRegion: company.headOffice.state,
          postalCode: company.headOffice.pincode,
          addressCountry: "IN",
        },
        areaServed: "IN",
        sameAs: [company.amazonStoreUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${company.url}/#website`,
        url: company.url,
        name: company.name,
        publisher: { "@id": `${company.url}/#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-herb-50 to-cream dark:from-[#07120a] dark:to-[#09140c]" />
        <div className="absolute inset-0 -z-10 animate-gradient-pan bg-mesh-herb" style={{ backgroundSize: "180% 180%" }} />
        {/* Floating gradient blobs */}
        <div className="absolute -left-24 top-10 -z-10 h-72 w-72 animate-blob bg-herbal-mint/20 blur-3xl dark:bg-herbal-mint/10" />
        <div className="absolute -right-16 bottom-0 -z-10 h-80 w-80 animate-blob bg-gold-400/20 blur-3xl dark:bg-gold-400/10" style={{ animationDelay: "3s" }} />

        <div className="container-page grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-fade-up">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1 text-xs font-semibold text-herb-700 dark:text-herb-200 shadow-sm border border-herb-200/60 dark:border-white/10">
              <span className="flex h-2 w-2 rounded-full bg-herbal-mint animate-pulse" />
              <span>GMP Certified Facility &bull; AYUSH Licensed &bull; Est. {company.established}</span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl text-herb-900 dark:text-white">
              <span className="mb-2 block text-sm sm:text-base font-bold uppercase tracking-wider text-herbal-teal dark:text-herbal-mint">
                {company.name} &mdash; Homeopathic Medicine Manufacturer
              </span>
              Scientific Care. <br />
              <span className="text-gradient-anim animate-gradient-pan">Natural Healing.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-herb-700 dark:text-herb-200 leading-relaxed">
              Carefully formulated homeopathic products, manufactured under strict GMP quality standards in Indore, India. Please use under the guidance of a registered practitioner.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/products" className="group btn-primary shimmer-sweep">
                Explore Formulations
              </Link>
              <a
                href={company.amazonStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#232f3e] px-5 py-3 text-sm font-bold text-[#ff9900] shadow-md border border-[#ff9900]/30 hover:bg-black transition-all duration-300 hover:-translate-y-0.5"
              >
                <AmazonIcon className="h-4 w-4 fill-[#ff9900] shrink-0" />
                <span>Buy from Amazon India</span>
              </a>
              <Link href="/contact" className="btn-outline">
                Become a Partner / Contact
              </Link>
            </div>

            {/* 3 Core Hero Badges from Website 1 */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-6 border-t border-herb-200/60 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold text-herb-700 dark:text-herb-300">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-herbal-teal/20 text-herbal-teal dark:text-herbal-mint">
                  ✓
                </span>
                <span>Standardized Formulations</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-herb-700 dark:text-herb-300">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-herbal-teal/20 text-herbal-teal dark:text-herbal-mint">
                  ✓
                </span>
                <span>Practitioner Guided</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-herb-700 dark:text-herb-300">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-herbal-teal/20 text-herbal-teal dark:text-herbal-mint">
                  ✓
                </span>
                <span>Indore GMP Facility</span>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Brand Video Showcase Frame */}
          <div className="relative">
            <div className="absolute -inset-4 -z-10 animate-blob bg-herb-100/70 blur-2xl dark:bg-herb-900/40" aria-hidden />
            <BrandVideoHero />

            {/* Mini preview row of top products */}
            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
              {products.slice(0, 4).map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="group relative aspect-square overflow-hidden rounded-xl glass p-1 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-herbal-mint"
                >
                  <Image src={p.image} alt={p.name} fill sizes="100px" className="object-contain p-2 transition-transform duration-300 group-hover:scale-110" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner from Website 1 */}
      <section className="border-y border-sand/80 bg-white/50 backdrop-blur-md dark:border-white/10 dark:bg-herb-950/60 py-7">
        <div className="container-page grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-herb-900 dark:text-white">15+</div>
            <div className="mt-1 text-xs font-semibold text-herb-600 dark:text-herb-300 uppercase tracking-wider">
              Specialist Formulations
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-herbal-teal dark:text-herbal-mint">GMP</div>
            <div className="mt-1 text-xs font-semibold text-herb-600 dark:text-herb-300 uppercase tracking-wider">
              Quality Standards
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-gold-500">AYUSH</div>
            <div className="mt-1 text-xs font-semibold text-herb-600 dark:text-herb-300 uppercase tracking-wider">
              Licensed Manufacturing
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-herb-900 dark:text-white">Indore, MP</div>
            <div className="mt-1 text-xs font-semibold text-herb-600 dark:text-herb-300 uppercase tracking-wider">
              Facility (Est. {company.established})
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Standards & Pillars from Website 1 */}
      <section className="section">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Pioneering Natural Healthcare</span>
            <h2 className="mt-2 text-3xl font-bold text-herb-900 dark:text-white">
              Committed to Quality, Safety & Standardized Care
            </h2>
            <p className="mt-3 text-sm text-herb-600 dark:text-herb-300 leading-relaxed">
              At New Century Medicine, we bridge the discipline of classical homeopathy with rigorous modern pharmaceutical manufacturing in Indore, Madhya Pradesh.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {manufacturingPillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <div className="group h-full rounded-3xl glass p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${p.color} text-white shadow-glow transition-transform duration-300 group-hover:scale-110`}>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      {p.icon}
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-herb-900 dark:text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-herb-700 dark:text-herb-300">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Formulations Catalog */}
      <section className="section relative overflow-hidden bg-gradient-to-b from-herb-50/50 to-transparent dark:from-herb-950/40 dark:to-transparent">
        <div className="container-page">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Explore Our Range</p>
                <h2 className="mt-2 text-3xl font-bold text-herb-900 dark:text-white">
                  Featured <span className="text-gradient">Formulations</span>
                </h2>
              </div>
              <Link href="/products" className="hidden text-sm font-semibold text-herb-700 transition hover:text-herb-900 dark:text-herb-300 dark:hover:text-white sm:block">
                View all {products.length} products →
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="btn-outline">View all products</Link>
          </div>
        </div>
      </section>

      {/* B2B Distributor & Commercial Desk from Website 1 */}
      <section className="section">
        <div className="container-page">
          <Reveal>
            <div className="rounded-3xl glass p-8 sm:p-12 shadow-card border border-white/60 dark:border-white/10">
              <div className="max-w-3xl">
                <span className="eyebrow">Commercial Distribution & Retail Partners</span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-herb-900 dark:text-white">
                  Partner with New Century Medicine
                </h2>
                <p className="mt-3 text-sm sm:text-base text-herb-700 dark:text-herb-300 leading-relaxed">
                  Expand your healthcare portfolio with GMP-manufactured homeopathic formulations. NCM offers dedicated commercial terms for regional stockists, retail chemists, and clinical practitioners.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {company.commercialPillars.map((c) => (
                  <div key={c.title} className="rounded-2xl bg-white/50 dark:bg-black/20 p-5 border border-sand/80 dark:border-white/5">
                    <span className="text-xs font-bold text-herbal-teal dark:text-herbal-mint block uppercase tracking-wider">
                      {c.title}
                    </span>
                    <p className="mt-2 text-xs text-herb-600 dark:text-herb-300 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-sand/70 dark:border-white/10">
                <a
                  href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
                    "Hello New Century Medicine, I would like to enquire about dealership, distribution, or bulk clinic supply."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group btn-gold shimmer-sweep"
                >
                  Send B2B Enquiry on WhatsApp
                </a>
                <Link href="/contact" className="btn-primary">
                  Submit Enquiry Form
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Location Showcase Section */}
      <section className="section pt-0">
        <div className="container-page">
          <Reveal>
            <LocationMap />
          </Reveal>
        </div>
      </section>
    </>
  );
}
