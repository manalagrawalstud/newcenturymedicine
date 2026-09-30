import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import LocationMap from "@/components/LocationMap";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${company.name} for product enquiries, bulk orders and distribution. Based in ${company.address.city}, ${company.address.state}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-page">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-2 text-4xl font-bold text-herb-900">Get in touch</h1>
        <p className="mt-3 max-w-2xl text-herb-700">
          Have a question about our products, or interested in stocking them? Send us a message and
          we&apos;ll respond as soon as we can.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <ContactCard title="WhatsApp" value={company.whatsapp} href={`https://wa.me/${company.whatsappNumber}`} />
            <ContactCard title="Email" value={company.email} href={`mailto:${company.email}`} />
            <div className="rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-herb-500">Head Office</h3>
              <p className="mt-2 text-herb-800">{company.headOffice.full}</p>
            </div>
            <div className="rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-herb-500">Manufacturing Facility</h3>
              <p className="mt-2 text-herb-800">{company.manufacturingFacility.full}</p>
            </div>
          </div>

          <div className="rounded-2xl glass p-6 shadow-card sm:p-8">
            <h2 className="text-xl font-bold text-herb-900">Send an enquiry</h2>
            <p className="mt-1 text-sm text-herb-600">Fields marked required must be completed.</p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>
        </div>

        <LocationMap />
      </div>
    </section>
  );
}

function ContactCard({ title, value, href }: { title: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-herbal-mint/60 hover:shadow-glow"
    >
      <h3 className="text-sm font-semibold uppercase tracking-wide text-herb-500">{title}</h3>
      <p className="mt-2 font-medium text-herb-800">{value}</p>
    </a>
  );
}
