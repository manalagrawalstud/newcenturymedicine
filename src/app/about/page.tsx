import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/company";
import { products, categories } from "@/lib/products";

export const metadata: Metadata = {
  title: "About Us",
  description: company.about,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const stats = [
    { value: `${products.length}`, label: "Products" },
    { value: `${categories.length}`, label: "Care categories" },
    { value: "GMP", label: "Certified facility" },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-herb-50 to-cream">
        <div className="absolute inset-0 -z-10 animate-gradient-pan bg-mesh-herb" style={{ backgroundSize: "180% 180%" }} />
        <div className="container-page py-16 sm:py-20 animate-fade-up">
          <p className="eyebrow">About Us</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold leading-tight text-herb-900 sm:text-5xl">
            {company.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-herb-700">{company.about}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          <div className="prose-soft lg:col-span-2">
            <h2 className="text-2xl font-bold text-herb-900">Who we are</h2>
            <p>
              {company.name} is a homeopathic medicine manufacturer based in {company.address.city},{" "}
              {company.address.state}. We develop and produce a broad range of homeopathic
              medicines — from everyday tonics to dedicated care for fever, digestion, skin and
              more — with a consistent focus on quality, safety and customer wellness.
            </p>
            <p>
              Our products are manufactured in a GMP-certified facility under an AYUSH manufacturing
              license, reflecting our commitment to dependable standards at every step. We believe
              good health should be accessible, and we work to bring trusted homeopathic options to
              families everywhere.
            </p>

            <h2 className="mt-8 text-2xl font-bold text-herb-900">Our commitment</h2>
            <p>
              Quality first, safety always, and wellness at the heart of everything we make. Whether
              you are a customer, retailer or distribution partner, we aim to be a reliable name you
              can depend on.
            </p>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-herb-500">At a glance</h3>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-herb-700">{s.value}</div>
                    <div className="mt-1 text-xs text-herb-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-herb-500">Get in touch</h3>
              <address className="mt-4 space-y-2 text-sm not-italic text-herb-700">
                <p>{company.address.full}</p>
                <p><a className="hover:text-herb-900" href={`mailto:${company.email}`}>{company.email}</a></p>
                <p>
                  <a className="hover:text-herb-900" href={`https://wa.me/${company.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                    WhatsApp: {company.whatsapp}
                  </a>
                </p>
              </address>
              <Link href="/contact" className="btn-primary mt-5 w-full">Contact us</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
