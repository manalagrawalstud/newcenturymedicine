import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import LocationMap from "@/components/LocationMap";
import { company } from "@/lib/company";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Commercial Desk | Indore Head Office & GMP Facility",
  description: `Contact ${company.name} for product enquiries, regional distribution, bulk orders, and clinic supply. Head Office at Dawa Bazar and GMP Facility at Shilnath Camp, Indore.`,
  path: "/contact",
});

export default function ContactPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <section className="section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="eyebrow">Get In Touch</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-herb-900 dark:text-white">
            Manufacturing & Commercial Desk
          </h1>
          <p className="mt-4 text-base sm:text-lg text-herb-700 dark:text-herb-200 leading-relaxed">
            For product queries, wholesale regional distribution, retail stocking, or clinic supply, reach out directly to our Indore offices or submit your requirement below. We respond promptly within 24 hours.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
          {/* Contact Cards List */}
          <div className="space-y-4">
            {/* WhatsApp Quick Chat */}
            <a
              href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
                "Hello New Century Medicine, I would like to enquire about your homeopathic medicines."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-herbal-mint/60 hover:shadow-glow border border-emerald-500/20"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-sm">
                  💬
                </span>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    WhatsApp Support (Direct Desk)
                  </h3>
                  <p className="text-sm font-bold text-herb-900 dark:text-white mt-0.5">
                    {company.whatsapp} (Click to Chat)
                  </p>
                </div>
              </div>
            </a>

            {/* Email Desk */}
            <a
              href={`mailto:${company.email}`}
              className="group block rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-herbal-mint/60 hover:shadow-glow"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-herb-500 to-herbal-teal text-white shadow-sm">
                  ✉️
                </span>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-herb-500 dark:text-herb-400">
                    Official Email
                  </h3>
                  <p className="text-sm font-bold text-herb-900 dark:text-white mt-0.5">
                    {company.email}
                  </p>
                </div>
              </div>
            </a>

            {/* Business Hours */}
            <div className="rounded-3xl glass p-6 shadow-card border border-white/60 dark:border-white/10">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-600 dark:text-gold-400 text-lg">
                  ⏰
                </span>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-herb-500 dark:text-herb-400">
                    Business Hours
                  </h3>
                  <p className="text-sm font-semibold text-herb-900 dark:text-white mt-0.5">
                    {company.businessHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Head Office Location Card */}
            <div className="rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow border border-white/60 dark:border-white/10">
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">🏢</span>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-herb-500 dark:text-herb-400">
                    Head Office & Commercial Desk
                  </h3>
                  <p className="mt-1 text-sm font-medium text-herb-800 dark:text-herb-200 leading-relaxed">
                    {company.headOffice.full}
                  </p>
                  <span className="inline-block mt-2 text-xs font-semibold text-herbal-teal dark:text-herbal-mint">
                    Landmark: Dawa Bazar, RNT Marg
                  </span>
                </div>
              </div>
            </div>

            {/* Manufacturing Facility Location Card */}
            <div className="rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow border border-white/60 dark:border-white/10">
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">🏭</span>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-herb-500 dark:text-herb-400">
                    GMP Manufacturing Facility
                  </h3>
                  <p className="mt-1 text-sm font-medium text-herb-800 dark:text-herb-200 leading-relaxed">
                    {company.manufacturingFacility.full}
                  </p>
                  <span className="inline-block mt-2 text-xs font-semibold text-herbal-teal dark:text-herbal-mint">
                    Landmark: Gokuldas Compound, Shilnath Camp
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form Card */}
          <div className="rounded-3xl glass p-7 sm:p-9 shadow-card border border-white/60 dark:border-white/10">
            <span className="eyebrow">Direct Commercial Desk</span>
            <h2 className="mt-1 text-2xl font-bold text-herb-900 dark:text-white">Send an Enquiry</h2>
            <p className="mt-1 text-xs sm:text-sm text-herb-600 dark:text-herb-300">
              Doctors, chemists, stockists, and individual patients — submit your requirements below.
            </p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>
        </div>

        {/* Real Interactive Location Map */}
        <LocationMap />
      </div>
    </section>
  );
}
