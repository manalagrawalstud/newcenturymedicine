import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-sand bg-herb-900 text-herb-100">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-white/95 px-2 py-1">
              <Image src="/logo.png" alt={`${company.name} logo`} width={120} height={44} className="h-8 w-auto" />
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-herb-200">{company.about}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/products" className="text-herb-200 hover:text-white">Products</Link></li>
            <li><Link href="/symptoms" className="text-herb-200 hover:text-white">Symptom Index</Link></li>
            <li><Link href="/about" className="text-herb-200 hover:text-white">About Us</Link></li>
            <li><Link href="/certifications" className="text-herb-200 hover:text-white">Certifications</Link></li>
            <li><Link href="/contact" className="text-herb-200 hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-herb-200">
            <li className="text-xs leading-relaxed">
              <strong className="block font-medium text-white">Head Office:</strong>
              {company.headOffice.full}
            </li>
            <li className="text-xs leading-relaxed">
              <strong className="block font-medium text-white">Manufacturing Facility:</strong>
              {company.manufacturingFacility.full}
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a>
            </li>
            <li>
              <a href={`https://wa.me/${company.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp: {company.whatsapp}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Stay in touch</h3>
          <p className="mt-4 text-sm text-herb-200">
            Reach us on WhatsApp for product enquiries, bulk orders and distribution.
          </p>
          <a
            href={`https://wa.me/${company.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-4"
          >
            Message us
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-herb-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p className="max-w-xl text-herb-400">
            <strong>Disclaimer:</strong> Homeopathic medicines are traditional remedies. The information on this website is for educational purposes and is not a substitute for professional medical advice, diagnosis, or treatment. Self-medication is not recommended. Please use under the guidance of a registered practitioner.
          </p>
        </div>
      </div>
    </footer>
  );
}
