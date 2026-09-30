"use client";

import { useState } from "react";
import { company } from "@/lib/company";

export default function LocationMap() {
  const [active, setActive] = useState<"headoffice" | "factory">("headoffice");

  const isHeadOffice = active === "headoffice";
  const currentAddress = isHeadOffice ? company.headOffice.full : company.manufacturingFacility.full;
  const mapQuery = isHeadOffice
    ? "122,+Dawa+Bazar,+13-14+RNT+Marg,+Indore,+Madhya+Pradesh+452001"
    : "518+Shilnathcamp+41-Gokuldas+Compound,+Shilnath+Camp,+Indore,+Madhya+Pradesh+452003";
  const directMapsUrl = `https://maps.google.com/?q=${encodeURIComponent(currentAddress)}`;

  return (
    <div className="mt-12 rounded-2xl glass p-6 shadow-card sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6">
        <div>
          <h2 className="text-xl font-bold text-herb-900">Interactive Location Map</h2>
          <p className="mt-1 text-sm text-herb-600">Explore our registered Head Office and GMP Manufacturing Unit in Indore.</p>
        </div>
        <div className="inline-flex rounded-xl border border-sand bg-white/70 p-1">
          <button
            type="button"
            onClick={() => setActive("headoffice")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              isHeadOffice ? "bg-herb-700 text-white shadow-sm" : "text-herb-700 hover:text-herb-900"
            }`}
          >
            Head Office
          </button>
          <button
            type="button"
            onClick={() => setActive("factory")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              !isHeadOffice ? "bg-herb-700 text-white shadow-sm" : "text-herb-700 hover:text-herb-900"
            }`}
          >
            Manufacturing Unit
          </button>
        </div>
      </div>

      <div className="relative h-[320px] w-full overflow-hidden rounded-xl border border-sand bg-cream">
        <iframe
          src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Google Map - ${isHeadOffice ? "Head Office" : "Manufacturing Facility"}`}
          className="w-full h-full"
        />
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl bg-herb-50/70 p-4 border border-herb-200/50">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-herb-700">
            {isHeadOffice ? "Head Office & Commercial Desk" : "GMP Manufacturing Unit"}
          </span>
          <p className="text-sm text-herb-900 font-medium">{currentAddress}</p>
        </div>
        <a
          href={directMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary text-xs shrink-0 self-start sm:self-auto"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
