// Company information.
// All values below are taken directly from the assets supplied by the company
// (info.txt). Fields with no supplied value use clearly-marked placeholders so
// they are easy to find and complete later.

export const company = {
  name: "New Century Medicine",
  shortName: "NCM",
  tagline: "Homeopathic medicines crafted for quality, safety and wellness",
  about:
    "New Century Medicine is a homeopathic medicine manufacturer committed to quality, safety and customer wellness.",
  domain: "newcenturymedicine.com",
  url: "https://newcenturymedicine.com",
  email: "newcenturymedicine@gmail.com",
  whatsapp: "+91 8770035693",
  // E.164 form used for click-to-chat / click-to-call links.
  whatsappNumber: "918770035693",
  headOffice: {
    line1: "122, 3rd Floor, Dawa Bazar, 13-14 RNT Marg",
    city: "Indore",
    state: "Madhya Pradesh",
    pincode: "452001",
    country: "India",
    full: "122, 3rd Floor, Dawa Bazar, 13-14 RNT Marg, Indore, Madhya Pradesh 452001",
  },
  manufacturingFacility: {
    line1: "518 Shilnathcamp 41-Gokuldas Compound, Shilnath Camp",
    city: "Indore",
    state: "Madhya Pradesh",
    pincode: "452003",
    country: "India",
    full: "518 Shilnathcamp 41-Gokuldas Compound, Shilnath Camp, Indore, Madhya Pradesh 452003",
  },
  address: {
    line1: "122, 3rd Floor, Dawa Bazar, 13-14 RNT Marg",
    city: "Indore",
    state: "Madhya Pradesh",
    pincode: "452001",
    country: "India",
    full: "122, 3rd Floor, Dawa Bazar, 13-14 RNT Marg, Indore, Madhya Pradesh 452001",
  },
  // Licenses / accreditations exactly as provided by the company.
  // Do NOT add any certification that is not on this list.
  licenses: [
    {
      name: "AYUSH Manufacturing License",
      description:
        "Licensed to manufacture homeopathic medicines under the Ministry of AYUSH framework.",
      // No license number / certificate document was supplied with the assets.
      number: "[License number to be added]",
      documentUrl: null as string | null,
    },
    {
      name: "GMP Certified Facility",
      description:
        "Good Manufacturing Practices (GMP) certified production facility, supporting consistent quality and safety standards.",
      number: "[Certificate number to be added]",
      documentUrl: null as string | null,
    },
  ],
  // No social media handles were supplied. Add URLs here to make the icons live.
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
  },
};

export type Company = typeof company;
