import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Certifications & Licenses",
  description: `Certifications and licenses held by ${company.name}, including its AYUSH manufacturing license and GMP-certified facility.`,
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <p className="eyebrow">Trust & Compliance</p>
        <h1 className="mt-2 text-4xl font-bold text-herb-900">Certifications & Licenses</h1>
        <p className="mt-3 max-w-2xl text-herb-700">
          {company.name} manufactures its homeopathic medicines under the following licenses and
          standards.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {company.licenses.map((l) => (
            <div key={l.name} className="group flex flex-col rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-herb-500 to-herbal-teal text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-4z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <h2 className="text-lg font-semibold text-herb-900">{l.name}</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-herb-700">{l.description}</p>

              <dl className="mt-4 text-sm">
                <dt className="text-herb-500">Reference</dt>
                <dd className="font-medium text-herb-800">{l.number}</dd>
              </dl>

              {l.documentUrl ? (
                <a href={l.documentUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5 self-start">
                  View document
                </a>
              ) : (
                <p className="mt-5 rounded-lg bg-cream px-3 py-2 text-xs text-herb-500">
                  Certificate document to be added.
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-start gap-4 rounded-2xl border border-herb-200 bg-herb-50 p-6">
          <span className="rounded-lg bg-white px-2 py-1">
            <Image src="/logo.png" alt={`${company.name} logo`} width={96} height={36} className="h-7 w-auto" />
          </span>
          <p className="text-sm leading-relaxed text-herb-700">
            The information on this page reflects the licenses and standards provided by{" "}
            {company.name}. No additional certifications are claimed. To verify license details or
            request documentation, please <a className="font-semibold underline" href={`mailto:${company.email}`}>contact us</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
