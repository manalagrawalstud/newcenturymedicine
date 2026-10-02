// Company information.
// All values below are taken directly from the assets supplied by the company
// (info.txt). Fields with no supplied value use clearly-marked placeholders so
// they are easy to find and complete later.

export const company = {
  name: "New Century Medicine",
  shortName: "NCM",
  tagline: "Scientific Care. Natural Healing. Redefined.",
  established: "2005",
  businessHours: "Monday - Saturday: 10:00 AM - 6:00 PM (IST)",
  about:
    "At New Century Medicine, we bridge the discipline of classical homeopathy with rigorous manufacturing standards. Operating from Indore, Madhya Pradesh since 2005, our facility adheres to Good Manufacturing Practices (GMP) and official homeopathic pharmacopoeias to produce safe, effective, and dependable remedies.",
  domain: "newcenturymedicine.com",
  url: "https://newcenturymedicine.com",
  email: "newcenturymedicine@gmail.com",
  whatsapp: "+91 8770035693",
  amazonStoreUrl: "https://www.amazon.in/s?k=New+Century+Medicine",
  // E.164 form used for click-to-chat / click-to-call links.
  whatsappNumber: "918770035693",
  disclaimer:
    "Homeopathic medicines are traditional remedies. The information on this website is for educational purposes and is not a substitute for professional medical advice, diagnosis, or treatment. Self-medication is not recommended. If symptoms persist, consult a registered homeopathic doctor.",
  headOffice: {
    line1: "122, 3rd Floor, Dawa Bazar, 13-14 RNT Marg",
    city: "Indore",
    state: "Madhya Pradesh",
    pincode: "452001",
    country: "India",
    full: "122, 3rd Floor, Dawa Bazar, 13-14 RNT Marg, Indore, Madhya Pradesh 452001",
    mapQuery: "122,+Dawa+Bazar,+13-14+RNT+Marg,+Indore,+Madhya+Pradesh+452001",
  },
  manufacturingFacility: {
    line1: "518 Shilnathcamp 41-Gokuldas Compound, Shilnath Camp",
    city: "Indore",
    state: "Madhya Pradesh",
    pincode: "452003",
    country: "India",
    full: "518 Shilnathcamp 41-Gokuldas Compound, Shilnath Camp, Indore, Madhya Pradesh 452003",
    mapQuery: "518+Shilnathcamp+41-Gokuldas+Compound,+Shilnath+Camp,+Indore,+Madhya+Pradesh+452003",
  },
  address: {
    line1: "122, 3rd Floor, Dawa Bazar, 13-14 RNT Marg",
    city: "Indore",
    state: "Madhya Pradesh",
    pincode: "452001",
    country: "India",
    full: "122, 3rd Floor, Dawa Bazar, 13-14 RNT Marg, Indore, Madhya Pradesh 452001",
  },
  // Accreditations and quality pillars from Website 1
  licenses: [
    {
      name: "AYUSH Manufacturing License",
      description:
        "Approved by the Ministry of AYUSH, Govt. of India, for manufacturing proprietary and classical homeopathic formulations under standardized pharmacopoeial standards.",
      number: "AYUSH-MP-IND",
      documentUrl: null as string | null,
    },
    {
      name: "GMP Certified Production Facility",
      description:
        "Produced in a Good Manufacturing Practices certified facility ensuring strict hygiene, air-filtration locks, and batch consistency.",
      number: "GMP-COMPLIANT-2005",
      documentUrl: null as string | null,
    },
    {
      name: "Pharmacopoeial Tested Raw Materials",
      description:
        "Select botanical mother tinctures, botanical extracts, and mineral precursors tested for chemical purity before dilution and potentization.",
      number: "HPI-STANDARDS",
      documentUrl: null as string | null,
    },
    {
      name: "Standardized Amber Glass Packaging",
      description:
        "Pharmaceutical grade amber glass bottles and sealed safety closures to protect delicate homeopathic dilutions from light and environmental degradation.",
      number: "PROTECTIVE-PACK",
      documentUrl: null as string | null,
    },
  ],
  // Commercial benefits from Website 1 B2B desk
  commercialPillars: [
    {
      title: "Competitive Commercial Terms",
      desc: "Structured wholesale margins and batch order discounts for authorized retailers, stockists, and regional distributors.",
      icon: "percent",
    },
    {
      title: "Direct Supply Chain from Indore",
      desc: "Direct dispatches from our Indore manufacturing facility with reinforced packing for break-free pan-India transit.",
      icon: "truck",
    },
    {
      title: "Product Detailing Aids & Collateral",
      desc: "Visual detailing aids, formula cards, and brochures to support homeopathic doctors, clinics, and medical stores.",
      icon: "file",
    },
    {
      title: "Full Regulatory Compliance",
      desc: "Official AYUSH manufacturing license copies and batch certificates of analysis supplied promptly on request.",
      icon: "shield",
    },
  ],
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
  },
};

export type Company = typeof company;
