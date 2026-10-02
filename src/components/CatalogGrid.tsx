"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import type { Product } from "@/lib/products";

const symptomFilters: { label: string; keywords: string[] }[] = [
  { label: "All Symptoms", keywords: [] },
  { label: "Fever & Flu", keywords: ["fever", "influenza", "chills", "dengue"] },
  { label: "Liver & Appetite", keywords: ["liver", "appetite", "sluggish", "fatty liver"] },
  { label: "Acidity, Gas & Bloating", keywords: ["acidity", "gas", "bloating", "heartburn", "indigestion"] },
  { label: "Hair Fall & Dandruff", keywords: ["hair", "dandruff", "hair fall", "scalp"] },
  { label: "Piles & Hemorrhoids", keywords: ["piles", "hemorrhoids", "fissure", "rectal"] },
  { label: "Women's Health & Periods", keywords: ["menstrual", "periods", "uterine", "leucorrhoea", "female"] },
  { label: "Bones & Joint Pain", keywords: ["bone", "joint", "fracture", "osteoporosis", "calcium"] },
  { label: "Kids Deworming", keywords: ["worm", "pinworm", "deworm", "bruxism", "teeth grinding"] },
  { label: "Vitiligo & White Spots", keywords: ["vitiligo", "leucoderma", "white patches", "pigment"] },
  { label: "Anemia & Energy", keywords: ["anemia", "hemoglobin", "fatigue", "vitality", "energy", "stamina"] },
  { label: "Cough & Cold", keywords: ["cough", "cold", "congestion", "bronchitis", "expectorant"] },
];

export default function CatalogGrid({
  products,
  categories,
}: {
  products: Product[];
  categories: string[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeSymptom, setActiveSymptom] = useState<string>("All Symptoms");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      // 1. Category Filter
      const matchesCat = activeCategory === "All" || p.category === activeCategory;

      // 2. Symptom Chip Filter
      let matchesSymptom = true;
      if (activeSymptom !== "All Symptoms") {
        const foundFilter = symptomFilters.find((f) => f.label === activeSymptom);
        if (foundFilter && foundFilter.keywords.length > 0) {
          matchesSymptom = foundFilter.keywords.some(
            (k) =>
              p.symptoms.some((s) => s.toLowerCase().includes(k)) ||
              p.indications.some((i) => i.toLowerCase().includes(k)) ||
              p.name.toLowerCase().includes(k) ||
              p.tagline.toLowerCase().includes(k)
          );
        }
      }

      // 3. Text Query Search (matches Name, Tagline, Category, Symptoms, Indications, and Ingredients!)
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.symptoms.some((s) => s.toLowerCase().includes(q)) ||
        p.indications.some((i) => i.toLowerCase().includes(q)) ||
        p.ingredients.some(
          (ing) =>
            ing.name.toLowerCase().includes(q) ||
            ing.purpose.toLowerCase().includes(q)
        );

      return matchesCat && matchesSymptom && matchesQuery;
    });
  }, [products, activeCategory, activeSymptom, query]);

  const tabs = ["All", ...categories];

  const clearAllFilters = () => {
    setActiveCategory("All");
    setActiveSymptom("All Symptoms");
    setQuery("");
  };

  return (
    <div>
      {/* Category Pills & Search Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setActiveCategory(t);
                setActiveSymptom("All Symptoms");
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                activeCategory === t
                  ? "bg-gradient-to-r from-herb-600 to-herbal-teal text-white shadow-glow"
                  : "glass text-herb-700 hover:border-herbal-mint/60 dark:text-herb-200 dark:hover:border-herbal-mint"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search symptoms, remedies, herbs…"
            className="w-full rounded-full glass px-4 py-2 pl-9 text-sm text-herb-900 outline-none transition focus:border-herbal-mint focus:ring-2 focus:ring-herbal-mint/40 dark:text-white dark:placeholder-herb-400 dark:border-white/10"
          />
          <svg
            className="absolute left-3 top-2.5 h-4 w-4 text-herb-500 dark:text-herb-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Instant Symptom Quick-Filters (High-Ranking SEO & Discovery) */}
      <div className="mt-5 rounded-2xl glass p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-herb-700 dark:text-herb-200 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-herbal-teal dark:text-herbal-mint" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Find by Common Health Symptoms:
          </span>
          {(activeCategory !== "All" || activeSymptom !== "All Symptoms" || query) && (
            <button
              onClick={clearAllFilters}
              className="text-xs text-herbal-teal dark:text-herbal-mint hover:underline font-semibold"
            >
              Reset Filters
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {symptomFilters.map((sf) => (
            <button
              key={sf.label}
              type="button"
              onClick={() => {
                setActiveSymptom(sf.label);
                if (sf.label !== "All Symptoms") {
                  setActiveCategory("All");
                }
              }}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all ${
                activeSymptom === sf.label
                  ? "bg-herb-800 text-white shadow-sm dark:bg-herbal-teal dark:text-herb-950 font-semibold"
                  : "bg-white/60 text-herb-700 hover:bg-white hover:text-herb-900 border border-herb-200/60 dark:bg-herb-900/60 dark:text-herb-300 dark:hover:bg-herb-800 dark:hover:text-white dark:border-herb-800/80"
              }`}
            >
              {sf.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-xs sm:text-sm text-herb-600 dark:text-herb-400">
        <p>
          Showing <span className="font-bold text-herb-900 dark:text-white">{filtered.length}</span> of{" "}
          <span className="font-bold text-herb-900 dark:text-white">{products.length}</span> formulations
        </p>
        {activeSymptom !== "All Symptoms" && (
          <span className="text-xs text-herbal-teal dark:text-herbal-mint font-semibold">
            Filtered by: {activeSymptom}
          </span>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl glass p-10 text-center">
          <svg className="mx-auto h-12 w-12 text-herb-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-3 text-lg font-bold text-herb-900 dark:text-white">No formulations found</h3>
          <p className="mt-1 text-sm text-herb-600 dark:text-herb-300 max-w-md mx-auto">
            We couldn&apos;t find any medicines matching &ldquo;{query || activeSymptom}&rdquo;. Try another symptom keyword or reset filters.
          </p>
          <button
            onClick={clearAllFilters}
            className="mt-5 btn-primary text-xs"
          >
            Show All Formulations
          </button>
        </div>
      )}
    </div>
  );
}
