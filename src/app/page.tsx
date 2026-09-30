import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { products } from "@/lib/products";
import { company } from "@/lib/company";

const featured = products.slice(0, 8);

const values = [
  {
    title: "Quality first",
    body: "Produced in a GMP-certified facility with a focus on consistent, dependable quality.",
    color: "from-herb-500 to-herbal-teal",
    icon: (
      <path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-4zM9 12l2 2 4-4" />
    ),
  },
  {
    title: "Homeopathic care",
    body: "A growing range of homeopathic medicines for everyday family wellness.",
    color: "from-herbal-teal to-brand-blue",
    icon: <path d="M12 21s-7-4.35-7-10a7 7 0 0114 0c0 5.65-7 10-7 10z" />,
  },
  {
    title: "Safety & wellness",
    body: "Committed to the safety and wellbeing of every customer we serve.",
    color: "from-gold-400 to-gold-600",
    icon: <path d="M20 6L9 17l-5-5" />,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-herb-50 to-cream" />
        <div className="absolute inset-0 -z-10 animate-gradient-pan bg-mesh-herb" style={{ backgroundSize: "180% 180%" }} />
        {/* floating blobs */}
        <div className="absolute -left-24 top-10 -z-10 h-72 w-72 animate-blob bg-herbal-mint/20 blur-3xl" />
        <div className="absolute -right-16 bottom-0 -z-10 h-80 w-80 animate-blob bg-gold-400/20 blur-3xl" style={{ animationDelay: "3s" }} />

        <div className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="eyebrow inline-flex items-center gap-2 rounded-full glass px-3 py-1">
              <span className="h-2 w-2 animate-pulse-glow rounded-full bg-herbal-mint" />
              Homeopathic Medicine Manufacturer
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              <span className="text-herb-900">Natural wellness, </span>
              <span className="text-gradient-anim animate-gradient-pan">crafted with care</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-herb-700">
              {company.name} is committed to quality, safety and customer wellness — bringing a
              trusted range of homeopathic medicines to families everywhere.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="group btn-primary shimmer-sweep">Explore products</Link>
              <Link href="/contact" className="btn-outline">Get in touch</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {company.licenses.map((l) => (
                <span key={l.name} className="rounded-full glass px-3 py-1 text-xs font-medium text-herb-700">
                  {l.name}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 animate-blob bg-herb-100/70 blur-2xl" aria-hidden />
            <div className="relative grid grid-cols-2 gap-4">
              {products.slice(0, 4).map((p, i) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="group relative aspect-square animate-float overflow-hidden rounded-2xl glass shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
                  style={{ animationDelay: `${i * 0.8}s` }}
                >
                  <span className="absolute inset-0 -z-10 bg-gradient-to-br from-white/40 to-herbal-mint/10" />
                  <Image src={p.image} alt={p.name} fill sizes="240px" className="object-contain p-4 transition-transform duration-500 group-hover:scale-110" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-page grid gap-6 sm:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 110}>
              <div className="group h-full rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${v.color} text-white shadow-glow transition-transform duration-300 group-hover:scale-110`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {v.icon}
                  </svg>
                </span>
                <h3 className="mt-4 text-lg font-semibold text-herb-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-herb-700">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-herb-50/60 to-transparent" />
        <div className="container-page">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Our range</p>
                <h2 className="mt-2 text-3xl font-bold text-herb-900">
                  Featured <span className="text-gradient">products</span>
                </h2>
              </div>
              <Link href="/products" className="hidden text-sm font-semibold text-herb-700 transition hover:text-herb-900 sm:block">
                View all {products.length} products →
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="btn-outline">View all products</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-herb px-6 py-12 text-center text-white shadow-glow sm:px-12">
              <div className="absolute -right-10 -top-10 h-44 w-44 animate-blob bg-white/10 blur-2xl" aria-hidden />
              <div className="absolute -bottom-12 -left-8 h-52 w-52 animate-blob bg-gold-400/20 blur-2xl" style={{ animationDelay: "2s" }} aria-hidden />
              <h2 className="relative text-3xl font-bold">Looking to stock our products?</h2>
              <p className="relative mx-auto mt-3 max-w-2xl text-herb-50/90">
                We welcome enquiries from retailers, distributors and customers. Reach out and our
                team will be glad to help.
              </p>
              <div className="relative mt-7 flex flex-wrap justify-center gap-3">
                <a href={`https://wa.me/${company.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="group btn-gold shimmer-sweep">
                  Enquire on WhatsApp
                </a>
                <Link href="/contact" className="btn inline-flex bg-white/90 text-herb-800 backdrop-blur hover:bg-white">
                  Contact us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
