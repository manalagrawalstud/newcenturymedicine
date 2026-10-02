"use client";

import { useState } from "react";
import { company } from "@/lib/company";

export default function LocationMap() {
  const [active, setActive] = useState<"headoffice" | "factory">("headoffice");

  const isHeadOffice = active === "headoffice";
  const currentAddress = isHeadOffice ? company.headOffice.full : company.manufacturingFacility.full;
  const mapQuery = isHeadOffice ? company.headOffice.mapQuery : company.manufacturingFacility.mapQuery;
  const directMapsUrl = `https://maps.google.com/?q=${encodeURIComponent(currentAddress)}`;

  return (
    <div className="mt-12 rounded-3xl glass p-6 shadow-card sm:p-8">
      {/* Header and Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-sand/60 dark:border-white/10">
        <div>
          <span className="eyebrow">Manufacturing & Commercial Presence</span>
          <h2 className="mt-1 text-2xl font-bold text-herb-900 dark:text-white">Our Indore Locations</h2>
          <p className="mt-1 text-xs sm:text-sm text-herb-600 dark:text-herb-300">
            Visit or contact our registered Head Office and GMP Manufacturing Facility in Indore, Madhya Pradesh.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="inline-flex rounded-xl border border-sand bg-white/70 p-1 dark:border-white/10 dark:bg-herb-900/60 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActive("headoffice")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
              isHeadOffice
                ? "bg-herb-700 text-white shadow-sm dark:bg-herbal-teal dark:text-herb-950 font-bold"
                : "text-herb-700 hover:text-herb-900 dark:text-herb-300 dark:hover:text-white"
            }`}
          >
            🏢 Head Office
          </button>
          <button
            type="button"
            onClick={() => setActive("factory")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
              !isHeadOffice
                ? "bg-herb-700 text-white shadow-sm dark:bg-herbal-teal dark:text-herb-950 font-bold"
                : "text-herb-700 hover:text-herb-900 dark:text-herb-300 dark:hover:text-white"
            }`}
          >
            🏭 Manufacturing Unit
          </button>
        </div>
      </div>

      {/* Embedded Map */}
      <div className="mt-6 relative h-[340px] sm:h-[380px] w-full overflow-hidden rounded-2xl border border-sand/80 bg-cream dark:border-white/10 dark:bg-[#09140c] shadow-inner">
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

      {/* Active Address Strip with Directions Button */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl bg-herb-50/80 p-5 border border-herb-200/60 dark:bg-herb-950/50 dark:border-herb-800/60">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-herb-700 dark:text-herbal-mint">
            <span className="h-2 w-2 rounded-full bg-herbal-teal animate-pulse" />
            {isHeadOffice ? "Head Office & Commercial Desk (Dawa Bazar)" : "GMP Manufacturing Unit (Gokuldas Compound)"}
          </span>
          <p className="mt-1 text-sm font-semibold text-herb-900 dark:text-white leading-relaxed">{currentAddress}</p>
          <p className="mt-1 text-xs text-herb-600 dark:text-herb-400">
            Operating Hours: <strong className="text-herb-800 dark:text-herb-200">{company.businessHours}</strong>
          </p>
        </div>
        <a
          href={directMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary text-xs shrink-0 self-start sm:self-auto gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Get Directions on Maps
        </a>
      </div>

      {/* Dual Summary Selector Cards */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setActive("headoffice")}
          className={`text-left rounded-xl p-3.5 border transition-all ${
            isHeadOffice
              ? "border-herbal-teal/80 bg-herb-100/50 dark:bg-herb-900/50 dark:border-herbal-mint"
              : "border-sand/70 bg-white/40 dark:bg-black/20 dark:border-white/5 hover:border-herb-300"
          }`}
        >
          <span className="text-xs font-bold text-herb-800 dark:text-white block">
            📍 Location 1: Head Office
          </span>
          <span className="text-xs text-herb-600 dark:text-herb-300 mt-0.5 block line-clamp-1">
            {company.headOffice.full}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActive("factory")}
          className={`text-left rounded-xl p-3.5 border transition-all ${
            !isHeadOffice
              ? "border-herbal-teal/80 bg-herb-100/50 dark:bg-herb-900/50 dark:border-herbal-mint"
              : "border-sand/70 bg-white/40 dark:bg-black/20 dark:border-white/5 hover:border-herb-300"
          }`}
        >
          <span className="text-xs font-bold text-herb-800 dark:text-white block">
            🏭 Location 2: Manufacturing Facility
          </span>
          <span className="text-xs text-herb-600 dark:text-herb-300 mt-0.5 block line-clamp-1">
            {company.manufacturingFacility.full}
          </span>
        </button>
      </div>
    </div>
  );
}
