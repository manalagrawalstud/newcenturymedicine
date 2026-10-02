import Image from "next/image";
import Link from "next/link";
import AmazonIcon from "@/components/AmazonIcon";
import { company } from "@/lib/company";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-sand bg-herb-900 text-herb-100 dark:border-white/10 dark:bg-[#060e08]">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand Information & Trust Badges */}
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-white/95 px-2 py-1">
              <Image src="/logo.png" alt={`${company.name} logo`} width={120} height={44} className="h-8 w-auto" />
            </span>
          </div>
          <p className="mt-4 text-xs sm:text-sm leading-relaxed text-herb-200">
            {company.about}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-herbal-mint border border-white/10">
              GMP Certified Facility
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-gold-400 border border-white/10">
              AYUSH Licensed
            </span>
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="text-herb-200 hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/products" className="text-herb-200 hover:text-white transition-colors">All Formulations</Link></li>
            <li><Link href="/symptoms" className="text-herb-200 hover:text-white transition-colors">Symptom Directory</Link></li>
            <li><Link href="/about" className="text-herb-200 hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/certifications" className="text-herb-200 hover:text-white transition-colors">Certifications & Standards</Link></li>
            <li><Link href="/contact" className="text-herb-200 hover:text-white transition-colors">Contact & Locations</Link></li>
            <li>
              <a
                href={company.amazonStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ff9900] hover:underline transition-colors flex items-center gap-1.5 font-semibold"
              >
                <span>Shop on Amazon India</span> ↗
              </a>
            </li>
          </ul>
        </div>

        {/* Contact & Location Details */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Indore Facilities</h3>
          <ul className="mt-4 space-y-2.5 text-xs text-herb-200">
            <li className="leading-relaxed">
              <strong className="block font-semibold text-white">Head Office:</strong>
              {company.headOffice.full}
            </li>
            <li className="leading-relaxed">
              <strong className="block font-semibold text-white">Manufacturing Facility:</strong>
              {company.manufacturingFacility.full}
            </li>
            <li>
              <strong className="block font-semibold text-white">Business Hours:</strong>
              {company.businessHours}
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-white underline">{company.email}</a>
            </li>
            <li>
              <a href={`https://wa.me/${company.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-white font-medium">
                WhatsApp: {company.whatsapp}
              </a>
            </li>
          </ul>
        </div>

        {/* Commercial Inquiries & WhatsApp CTA */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Commercial Desk</h3>
          <p className="mt-4 text-xs sm:text-sm leading-relaxed text-herb-200">
            Reach out for wholesale stockist terms, retail medical store supply, clinic orders, and individual deliveries pan-India.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
                "Hello New Century Medicine, I would like to enquire about your homeopathic remedies."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-1.5"
            >
              Chat on WhatsApp
            </a>
            <a
              href={company.amazonStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#232f3e] px-4 py-2 text-xs font-bold text-[#ff9900] shadow-sm border border-[#ff9900]/30 hover:bg-black transition-colors"
            >
              <AmazonIcon className="h-3.5 w-3.5 fill-[#ff9900] shrink-0" />
              <span>Amazon India</span>
            </a>
          </div>
        </div>
      </div>

      {/* Official Healthcare Disclaimer Bar from Website 1 */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="container-page py-4">
          <p className="text-xs leading-relaxed text-herb-300">
            <strong className="text-white">Healthcare Disclaimer:</strong> {company.disclaimer}
          </p>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-4 text-xs text-herb-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {company.name}. All rights reserved. Indore, Madhya Pradesh, India.</p>
          <p className="text-herb-400">Natural Healing Redefined • Est. {company.established}</p>
        </div>
      </div>
    </footer>
  );
}
