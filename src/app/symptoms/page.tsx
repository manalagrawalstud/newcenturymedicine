import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Symptom & Remedy Health Index | Homeopathic Treatments",
  description:
    "Find recommended homeopathic formulations by health symptom. Browse targeted remedies for liver health, fever, acidity, piles, hair fall, women's care, vitiligo, and kids deworming.",
  path: "/symptoms",
  keywords: [
    "homeopathic remedies by symptom",
    "homeopathy symptoms guide",
    "liver tonic homeopathy",
    "fever remedy homeopathy",
    "vitiligo homeopathic cure",
    "piles bleeding treatment",
    "kids deworming syrup",
  ],
});

type SymptomGroup = {
  title: string;
  icon: string;
  description: string;
  remedySlug: string;
  remedyName: string;
  remedyForm: string;
  symptoms: string[];
};

const symptomGroups: SymptomGroup[] = [
  {
    title: "Liver, Appetite & Digestion",
    icon: "🫀",
    description: "Sluggish liver metabolism, poor appetite, bloating after meals, and fatty liver support.",
    remedySlug: "alfa-liv",
    remedyName: "Alfa-Liv Syrup",
    remedyForm: "Syrup (200 ml)",
    symptoms: ["Loss of appetite", "Sluggish liver", "Fatty liver", "Indigestion & gas", "Post-illness exhaustion"],
  },
  {
    title: "Viral Fever, Flu & Body Aches",
    icon: "🌡️",
    description: "Seasonal fevers, influenza, sudden temperature spikes, shivering chills, and muscular soreness.",
    remedySlug: "anti-fever",
    remedyName: "Anti-Fever Syrup",
    remedyForm: "Syrup (100 ml)",
    symptoms: ["High temperature", "Influenza", "Chills & shivering", "Muscular soreness", "Feverish headache"],
  },
  {
    title: "Dengue, Chikungunya & Bone Pain",
    icon: "🦴",
    description: "Deep skeletal bone-breaking aches, severe joint pain, dengue, malarial spikes, and fracture recovery.",
    remedySlug: "boneset",
    remedyName: "Boneset Syrup",
    remedyForm: "Syrup (100 ml)",
    symptoms: ["Dengue bone aches", "Chikungunya joint stiffness", "Malarial fever spikes", "Fracture healing"],
  },
  {
    title: "Heartburn, Gas & Acidity (GERD)",
    icon: "🔥",
    description: "Hyperacidity, acid reflux, chest burning, painful stomach flatulence, and sour belching.",
    remedySlug: "gastrogel",
    remedyName: "Gastrogel Syrup",
    remedyForm: "Syrup (100 ml)",
    symptoms: ["Hyperacidity & heartburn", "Flatulence & gas", "Sour belching", "Digestive colic & heaviness"],
  },
  {
    title: "Hair Fall, Dandruff & Scalp Health",
    icon: "💇",
    description: "Severe hair fall, thinning roots, persistent dandruff, dry flaky scalp, and premature graying.",
    remedySlug: "arnica-hair-tonic",
    remedyName: "Arnica Hair Tonic",
    remedyForm: "Hair Tonic (200 ml)",
    symptoms: ["Excessive hair fall", "Dandruff flaking", "Itchy scalp", "Premature graying", "Weak roots"],
  },
  {
    title: "Irregular Periods & Menstrual Cramps",
    icon: "🌸",
    description: "Delayed periods, painful dysmenorrhea cramps, leucorrhoea, and female hormonal imbalances.",
    remedySlug: "femolex",
    remedyName: "Femolex Syrup",
    remedyForm: "Syrup (200 ml)",
    symptoms: ["Irregular periods", "Menstrual cramps", "Leucorrhoea", "Pelvic heaviness", "Hormonal fatigue"],
  },
  {
    title: "Period Delay & Cycle Regulation (PCOS)",
    icon: "⏳",
    description: "Suppressed or scanty menses, stress-induced delays, and PCOS cycle irregularities.",
    remedySlug: "regulex",
    remedyName: "Regulex Drops",
    remedyForm: "Drops (30 ml)",
    symptoms: ["Delayed menses", "Scanty flow", "PCOS cycle support", "Amenorrhea", "Pelvic congestion"],
  },
  {
    title: "Piles, Hemorrhoids & Fissures",
    icon: "🩺",
    description: "Bleeding piles, acute burning pain during stool, anal fissures, and chronic constipation.",
    remedySlug: "pilex-super",
    remedyName: "Pilex Super Syrup",
    remedyForm: "Syrup (200 ml)",
    symptoms: ["Bleeding piles", "Rectal burning", "Anal fissures", "Constipation", "Hemorrhoidal swelling"],
  },
  {
    title: "Kids Deworming & Teeth Grinding",
    icon: "🧒",
    description: "Pinworms, roundworms, nighttime teeth grinding (bruxism), nose rubbing, and anal itching in children.",
    remedySlug: "wormcon",
    remedyName: "Wormcon Syrup",
    remedyForm: "Syrup (100 ml)",
    symptoms: ["Pinworms & roundworms", "Teeth grinding in sleep", "Anal itching", "Abdominal colic", "Poor appetite"],
  },
  {
    title: "Vitiligo & White Skin Patches",
    icon: "✨",
    description: "Skin depigmentation, spreading white patches (leucoderma), and melanin stimulation.",
    remedySlug: "leucodermine",
    remedyName: "Leucodermine Powder",
    remedyForm: "Oral Powder (30 gm)",
    symptoms: ["Vitiligo white patches", "Leucoderma spots", "Melanin reactivation", "Skin depigmentation"],
  },
  {
    title: "Anemia, Low Hemoglobin & Fatigue",
    icon: "🩸",
    description: "Iron deficiency anemia, dark eye circles, shortness of breath, and chronic daily tiredness.",
    remedySlug: "iron-super",
    remedyName: "Iron Super Syrup",
    remedyForm: "Syrup (200 ml)",
    symptoms: ["Iron deficiency anemia", "Low hemoglobin", "Chronic fatigue", "Pale skin", "Low stamina"],
  },
  {
    title: "Calcium Deficiency & Weak Bones",
    icon: "🥛",
    description: "Osteoporosis, brittle bones, slow teething in kids, and joint stiffness in elderly and nursing mothers.",
    remedySlug: "super-calcium",
    remedyName: "Super Calcium Syrup",
    remedyForm: "Syrup (200 ml)",
    symptoms: ["Calcium deficiency", "Weak bones", "Osteoporosis", "Slow teething", "Pregnancy mineral needs"],
  },
  {
    title: "Cough, Bronchitis & Chest Congestion",
    icon: "🫁",
    description: "Dry hacking cough, wet mucus cough with chest rattling, throat tickling, and bronchitis.",
    remedySlug: "centodol",
    remedyName: "Centodol Syrup",
    remedyForm: "Syrup (100 ml)",
    symptoms: ["Dry tickling cough", "Productive wet cough", "Chest congestion", "Sore throat", "Bronchitis"],
  },
  {
    title: "Brain Fog, Stress & Burnout",
    icon: "⚡",
    description: "Mental exhaustion, nervous debility, loss of concentration, and lack of physical stamina.",
    remedySlug: "vitagin-forte",
    remedyName: "Vitagin Forte Drops",
    remedyForm: "Drops (30 ml)",
    symptoms: ["Mental fatigue", "Physical burnout", "Brain fog", "Low stamina", "Nervous irritability"],
  },
];

export default function SymptomsPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Symptoms", path: "/symptoms" },
  ]);

  return (
    <section className="section relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="absolute inset-0 -z-10 bg-mesh-herb opacity-70" />
      <div className="container-page">
        <span className="eyebrow">Health & Symptom Directory</span>
        <h1 className="mt-2 text-3xl font-extrabold text-herb-900 dark:text-white sm:text-5xl">
          Find Homeopathic Remedies by <span className="text-gradient">Symptoms</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-herb-700 dark:text-herb-200 leading-relaxed">
          Search clinically standardized formulations from New Century Medicine based on common ailments. Every formulation is manufactured under an AYUSH license and adheres to pharmacopoeial standards.
        </p>

        {/* Symptoms Index Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {symptomGroups.map((group) => {
            const product = products.find((p) => p.slug === group.remedySlug);
            return (
              <div
                key={group.title}
                className="group flex flex-col justify-between rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glow hover:border-herbal-mint/60"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{group.icon}</span>
                    <h2 className="text-lg font-bold text-herb-900 dark:text-white group-hover:text-herbal-teal dark:group-hover:text-herbal-mint transition-colors">
                      {group.title}
                    </h2>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-herb-600 dark:text-herb-300 leading-relaxed">
                    {group.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.symptoms.map((sym) => (
                      <span
                        key={sym}
                        className="rounded-full bg-white/70 px-2.5 py-0.5 text-[11px] font-medium text-herb-800 border border-herb-200/60 dark:bg-herb-900/60 dark:text-herb-200 dark:border-herb-800/80"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/60 dark:border-white/10 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-herb-500 dark:text-herb-400">
                      Recommended Remedy:
                    </span>
                    <p className="text-sm font-bold text-herb-900 dark:text-white">{group.remedyName}</p>
                    <span className="text-xs text-herb-600 dark:text-herb-400">{group.remedyForm}</span>
                  </div>

                  <Link
                    href={`/products/${group.remedySlug}`}
                    className="btn-primary text-xs px-3.5 py-2"
                  >
                    View Remedy →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clinical Advisory Banner */}
        <div className="mt-16 rounded-3xl glass p-6 sm:p-8 border-l-4 border-l-gold-500 text-xs sm:text-sm text-herb-700 dark:text-herb-300 leading-relaxed">
          <h3 className="font-bold text-herb-900 dark:text-white text-base mb-1">Physician Advisory & Safe Usage</h3>
          <p>
            Homeopathic medicines are traditional remedies prepared according to official homeopathic pharmacopoeias. While safe and non-toxic, diagnosis by a registered homeopathic doctor is recommended for persistent or severe symptoms. Self-medication is not advised for prolonged chronic ailments.
          </p>
        </div>
      </div>
    </section>
  );
}
