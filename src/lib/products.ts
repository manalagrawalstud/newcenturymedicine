// Product catalogue with rich medical indications, symptom keywords, and clinical formulations.
// Optimized for Google Search Rankings (SEO), Medical Schema.org JSON-LD, and WebP delivery.

export type Ingredient = {
  name: string;
  purpose: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  form: string;
  size: string;
  category: string;
  description: string;
  fullDescription: string;
  symptoms: string[];
  indications: string[];
  ingredients: Ingredient[];
  dosage: string;
  highlights: string[];
  image: string;
  gallery: string[];
  seoTitle: string;
  metaDescription: string;
  amazonUrl: string | null;
};

// Automatic WebP file mapper to ensure 96%+ smaller images load
const base = (slug: string, file: string) => {
  const webpFile = file.replace(/\.(png|jpe?g)$/i, ".webp");
  return `/products/${slug}/${webpFile}`;
};

export const products: Product[] = [
  {
    slug: "alfa-liv",
    name: "Alfa-Liv Syrup",
    tagline: "General & Liver Tonic",
    form: "Syrup",
    size: "200 ml",
    category: "Digestive Care",
    description:
      "Alfa-Liv is a scientifically formulated homeopathic liver tonic designed to support hepatoprotective function, improve digestion, and stimulate natural appetite. Ideal for sluggish liver, bloating, indigestion, and general fatigue.",
    fullDescription:
      "Alfa-Liv is a gentle yet potent hepatoprotective formulation combining restorative botanicals like Alfalfa and Carduus Marianus. It assists the liver in detoxification, enhances bile secretion for smooth fat digestion, relieves upper abdominal fullness, and restores physical vitality lost to digestive weakness.",
    symptoms: [
      "Loss of appetite",
      "Sluggish liver",
      "Fatty liver support",
      "Indigestion and fullness",
      "Abdominal bloating",
      "General fatigue and exhaustion",
      "Poor nutrient assimilation",
    ],
    indications: [
      "Loss of appetite and poor digestion",
      "Sluggish liver and abdominal bloating after meals",
      "General weakness and fatigue due to digestive inactivity",
      "Supportive care in fatty liver and mild liver congestion",
      "Post-illness convalescence and nutrition assimilation",
    ],
    ingredients: [
      { name: "Alfalfa Ø", purpose: "Nutritive restorative tonic, tones digestion and stimulates appetite." },
      { name: "Carduus Marianus Ø", purpose: "Renowned hepatoprotective remedy for liver congestion, jaundice, and bile flow." },
      { name: "Chelidonium Majus Ø", purpose: "Relieves liver pain, jaundice symptoms, and gallbladder sluggishness." },
      { name: "Hydrastis Canadensis Ø", purpose: "Soothes mucous membranes, relieves chronic indigestion and constipation." },
    ],
    dosage:
      "Adults: 1-2 teaspoonfuls twice daily before meals. Children: Half the adult dose, or as directed by the physician.",
    highlights: [
      "Supports healthy liver metabolism & bile flow",
      "Natural appetite booster without chemical stimulants",
      "Aids in post-illness recovery and stamina",
      "AYUSH approved GMP-certified homeopathic formulation",
    ],
    image: base("alfa-liv", "alfa-liv-front.png"),
    gallery: [
      base("alfa-liv", "alfa-liv-box.png"),
      base("alfa-liv", "alfa-liv-back.png"),
    ],
    seoTitle: "Alfa-Liv Syrup | Homeopathic Liver Tonic for Appetite & Digestion | NCM",
    metaDescription:
      "Buy Alfa-Liv homeopathic liver tonic (200 ml) by New Century Medicine. Enriched with Carduus Marianus and Alfalfa for sluggish liver, bloating, and appetite stimulation.",
    amazonUrl: "https://www.amazon.in/dp/B0D94GVNC3",
  },
  {
    slug: "anti-fever",
    name: "Anti-Fever Syrup",
    tagline: "For Influenza & Different Fever",
    form: "Syrup",
    size: "100 ml",
    category: "Fever Care",
    description:
      "Anti-Fever is a dependable homeopathic solution for managing body temperature, muscular soreness, chills, and flu-like symptoms. Formulated with time-tested botanical remedies to support the immune system gently.",
    fullDescription:
      "Anti-Fever is designed to offer natural comfort across early and acute stages of viral, seasonal, and climatic fevers. By reducing body heat, soothing throbbing headaches, and reducing intense bone and muscle soreness, it helps patients rest comfortably without gastric irritation or drowsiness.",
    symptoms: [
      "High body temperature and fever",
      "Influenza and viral flu",
      "Chills and shivering",
      "Body ache and muscular soreness",
      "Feverish headache and restlessness",
      "Seasonal climatic fever",
    ],
    indications: [
      "High body temperature and fever associated with cold and flu",
      "Chills, shivering, and sensitivity to cold drafts",
      "Severe muscular soreness, backache, and limb pain",
      "Early stages of viral infections and influenza",
      "Post-fever restlessness and exhaustion",
    ],
    ingredients: [
      { name: "Baptisia Tinctoria Ø", purpose: "Combats toxic states, high temperature, and muscular prostration." },
      { name: "Eupatorium Perfoliatum 3x", purpose: "Relieves deep aching pain in bones and muscles during fevers." },
      { name: "Gelsemium Sempervirens 3x", purpose: "Relieves dizziness, heavy eyelids, and feverish trembling." },
      { name: "Aconitum Napellus 6x", purpose: "Addresses sudden onset of high fever and restlessness after cold wind." },
    ],
    dosage:
      "Adults: 1-2 teaspoonfuls in half a cup of warm water 3-4 times daily. In acute fever, every 2 hours, or as prescribed by a doctor.",
    highlights: [
      "Broad-spectrum relief for seasonal & viral fevers",
      "Relieves body aches and shivering naturally",
      "Gentle formula suitable for the entire family",
      "Zero drowsiness and non-habit forming",
    ],
    image: base("anti-fever", "anti-fever-front.png"),
    gallery: [
      base("anti-fever", "anti-fever-box.png"),
      base("anti-fever", "anti-fever-box-2.png"),
      base("anti-fever", "anti-fever-side.png"),
      base("anti-fever", "anti-fever-back.png"),
    ],
    seoTitle: "Anti-Fever Syrup | Homeopathic Medicine for Viral Fever & Influenza | NCM",
    metaDescription:
      "Anti-Fever homeopathic syrup (100 ml) for fever, chills, body ache, and influenza. Natural immune support manufactured in Indore by New Century Medicine.",
    amazonUrl: null,
  },
  {
    slug: "arnica-hair-tonic",
    name: "Arnica Hair Tonic",
    tagline: "Suitable for All Hair Types",
    form: "Hair Tonic / Oil",
    size: "100 ml / 200 ml",
    category: "Hair Care",
    description:
      "Arnica Hair Tonic is an enriched herbal-homeopathic scalp therapy formulated with Arnica Montana, Jaborandi, and Cantharis to combat excessive hair fall, prevent premature graying, and control persistent dandruff.",
    fullDescription:
      "Enriched with active botanical mother tinctures, Arnica Hair Tonic penetrates deeply into the scalp follicles. Jaborandi stimulates healthy micro-circulation and melanin preservation, Arnica soothes scalp inflammation and root tension, while Cantharis keeps the scalp cool and clear of fungal flaking.",
    symptoms: [
      "Excessive hair fall and thinning",
      "Dandruff and itchy flaky scalp",
      "Premature graying of hair",
      "Dry, damaged, split ends",
      "Scalp heat, tension, and headache",
    ],
    indications: [
      "Hair fall triggered by stress, water hardness, or seasonal changes",
      "Dandruff control and relief from itchy, dry scalp",
      "Promotes thicker root anchoring and stimulates new follicle growth",
      "Conditions dry hair shafts leaving them soft, shiny, and manageable",
    ],
    ingredients: [
      { name: "Arnica Montana Ø", purpose: "Stimulates scalp blood flow, strengthens hair roots and reduces stress." },
      { name: "Jaborandi Ø", purpose: "Foremost homeopathic remedy for arresting hair fall and darkening hair." },
      { name: "Cantharis Ø", purpose: "Cooling antiseptic action that eliminates dandruff and scalp irritation." },
    ],
    dosage:
      "Apply sufficient quantity to the scalp and gently massage with fingertips in circular motions. Leave overnight or for 2 hours before washing. Use 2-3 times weekly.",
    highlights: [
      "Tri-action formula: Hair fall control, dandruff relief, root nourishment",
      "Infused with pure Jaborandi & Arnica Montana mother tinctures",
      "Non-greasy, pleasant herbal aroma suitable for daily use",
      "100% free from harsh chemicals and mineral oils",
    ],
    image: base("arnica-hair-tonic", "arnica-hair-oil-front.png"),
    gallery: [
      base("arnica-hair-tonic", "arnica-hair-oil-side.png"),
      base("arnica-hair-tonic", "arnica-hair-oil-back.png"),
    ],
    seoTitle: "Arnica Hair Tonic | Homeopathic Anti Hair Fall & Dandruff Oil | NCM",
    metaDescription:
      "Arnica Hair Tonic with Jaborandi and Cantharis for severe hair fall control, dandruff elimination, and scalp health. Manufactured by New Century Medicine.",
    amazonUrl: null,
  },
  {
    slug: "boneset",
    name: "Boneset Syrup",
    tagline: "For All Kinds of Fever",
    form: "Syrup",
    size: "30 ml / 100 ml",
    category: "Fever Care",
    description:
      "Boneset is an exceptional homeopathic remedy formulated especially for high fevers accompanied by severe bone-breaking aches, including dengue, chikungunya, malarial, and acute viral fevers.",
    fullDescription:
      "Named after Eupatorium Perfoliatum (traditionally known as 'Boneset'), this formulation addresses the intense aching soreness of muscles, periosteum, and joints that makes patients feel as if their bones are bruised or broken. Combined with Symphytum and Calcarea Phos, it also provides skeletal and fracture-healing support.",
    symptoms: [
      "Dengue fever bone aches",
      "Chikungunya joint stiffness",
      "Malarial chills and fever spikes",
      "Severe back and limb pain",
      "Viral fever prostration",
      "Fracture union and bone healing",
    ],
    indications: [
      "High body temperature in viral, dengue, and chikungunya outbreaks",
      "Deep bone ache, joint soreness, and muscular stiffness",
      "Relief from post-viral joint swelling and weakness",
      "Supportive mineral assimilation for bone recovery and fracture union",
    ],
    ingredients: [
      { name: "Eupatorium Perfoliatum Ø (Boneset)", purpose: "Primary remedy for bone-breaking pain, chills, and fever spikes." },
      { name: "Symphytum Officinale Ø", purpose: "Accelerates callus formation and cellular union of injured bone and cartilage." },
      { name: "Calcarea Phosphorica 6x", purpose: "Biochemic tissue salt essential for bone density and joint strength." },
    ],
    dosage:
      "Adults: 10-15 drops in warm water 3 times a day. Children: 5-7 drops 3 times a day, or as directed by a healthcare physician.",
    highlights: [
      "Specialist formulation for dengue & chikungunya joint pain",
      "Fast relief from deep skeletal and muscular soreness",
      "Promotes fracture healing and bone density",
      "AYUSH licensed homeopathic medicine",
    ],
    image: base("boneset", "bone-set-front.png"),
    gallery: [
      base("boneset", "bone-set-box.png"),
      base("boneset", "bone-set-side.png"),
      base("boneset", "bone-set-back.png"),
      base("boneset", "bone-set-front-30ml.png"),
      base("boneset", "bone-set-box-30ml.png"),
    ],
    seoTitle: "Boneset Syrup | Dengue, Chikungunya & Viral Fever Relief | NCM",
    metaDescription:
      "Boneset homeopathic syrup for viral fever, dengue, chikungunya bone pain, and joint aches. Formulated with Eupatorium and Symphytum by New Century Medicine.",
    amazonUrl: "https://www.amazon.in/dp/B0D8G3QVHT",
  },
  {
    slug: "femolex",
    name: "Femolex Syrup",
    tagline: "Ideal Tonic for Females",
    form: "Syrup",
    size: "200 ml",
    category: "Women's Care",
    description:
      "Femolex is an all-natural homeopathic uterine tonic formulated to regularize menstrual cycles, relieve menstrual cramps (dysmenorrhea), and alleviate weakness, backaches, and mood swings.",
    fullDescription:
      "Femolex bridges traditional botanical wisdom with homeopathic potencies. Featuring Janosia Ashoka and Pulsatilla, it harmonizes the endocrine and reproductive axis, resolves pelvic congestion, regularizes delayed or painful menses, and relieves post-menstrual fatigue and irritability.",
    symptoms: [
      "Irregular or delayed periods",
      "Painful menstrual cramps (dysmenorrhea)",
      "Leucorrhoea and pelvic discomfort",
      "Lower backache during menstruation",
      "Premenstrual mood swings and irritability",
      "Loss of energy and female weakness",
    ],
    indications: [
      "Irregular, delayed, or scanty menstruation",
      "Spasmodic uterine cramps and lower back pain during flow",
      "Non-specific leucorrhoea and pelvic congestion",
      "Hormonal imbalances, irritability, and menstrual headaches",
      "General debility, loss of stamina, and anemia in women",
    ],
    ingredients: [
      { name: "Janosia Ashoka Ø", purpose: "Foremost uterine tonic, regularizes menstrual flow and relieves cramps." },
      { name: "Pulsatilla Nigricans 3x", purpose: "Addresses delayed, suppressed, and painful menses, balances mood." },
      { name: "Sepia 6x", purpose: "Relieves bearing-down pelvic sensation, fatigue, and hormonal weariness." },
      { name: "Caulophyllum Thalictroides 3x", purpose: "Relieves spasmodic uterine contractions and menstrual colic." },
    ],
    dosage:
      "1-2 teaspoonfuls (5-10ml) twice daily with a little water after meals, or as advised by your physician.",
    highlights: [
      "Comprehensive uterine health and hormone balancing support",
      "Non-hormonal, non-habit forming homeopathic formula",
      "Relieves menstrual cramps and backaches gently",
      "Trusted female restorative tonic across India",
    ],
    image: base("femolex", "femolex-front.png"),
    gallery: [
      base("femolex", "femolex-box.png"),
      base("femolex", "femolex-box-2.png"),
      base("femolex", "femolex-back.png"),
      base("femolex", "femolex-front-2.png"),
    ],
    seoTitle: "Femolex Syrup | Homeopathic Uterine Tonic for Menstrual Health | NCM",
    metaDescription:
      "Femolex homeopathic female tonic (200 ml) for irregular periods, menstrual cramps, leucorrhoea, and hormonal balance. Enriched with Ashoka and Pulsatilla.",
    amazonUrl: "https://www.amazon.in/dp/B0D94HC6B4",
  },
  {
    slug: "gastrogel",
    name: "Gastrogel Syrup",
    tagline: "For All Painful Gastric Ailments",
    form: "Syrup",
    size: "100 ml",
    category: "Digestive Care",
    description:
      "Gastrogel is an effective antacid and digestive drop for rapid relief from hyperacidity, sour eructations, heartburn, painful stomach gas, flatulence, and post-meal heaviness.",
    fullDescription:
      "Gastrogel targets both upper and lower gastrointestinal discomfort. By normalizing gastric secretions and supporting healthy peristaltic movement, it relieves acid reflux without rebound hyperacidity or interfering with beneficial digestive enzymes.",
    symptoms: [
      "Hyperacidity and burning heartburn",
      "Flatulence, gas, and abdominal bloating",
      "Sour belching and acid reflux",
      "Stomach colic and cramping due to trapped gas",
      "Indigestion after oily, spicy, or heavy food",
    ],
    indications: [
      "Hyperacidity, gastroesophageal reflux (GERD), and burning in the chest",
      "Flatulence, painful gas distention, and stomach fullness",
      "Sour eructations, belching, and acid regurgitation",
      "Spasmodic digestive colic and nausea from dietary indiscretion",
    ],
    ingredients: [
      { name: "Carbo Vegetabilis 6x", purpose: "Famous for relieving acute abdominal distention, gas, and belching." },
      { name: "Nux Vomica 3x", purpose: "Relieves indigestion, stomach acidity, and spasms from rich foods or stress." },
      { name: "Robinia Pseudacacia 3x", purpose: "Neutralizes burning acid reflux, sour vomiting, and heartburn." },
      { name: "Lycopodium Clavatum 6x", purpose: "Addresses lower abdominal bloating, wind, and sluggish liver digestion." },
    ],
    dosage:
      "Adults: 1-2 teaspoonfuls (or 10-15 drops) in warm water 3 times a day, 15 minutes before or after meals.",
    highlights: [
      "Rapid relief from acidity, heartburn, and bloating",
      "Non-metallic, sugar-free formula gentle on the stomach",
      "Does not cause constipation or rebound hyperacidity",
      "Ideal companion for frequent indigestion and gastric gas",
    ],
    image: base("gastrogel", "gastrogyl-front.png"),
    gallery: [
      base("gastrogel", "gastrogyl-box.png"),
      base("gastrogel", "gastrogyl-box-2.png"),
      base("gastrogel", "gastrogyl-side.png"),
      base("gastrogel", "gastrogyl-back.png"),
    ],
    seoTitle: "Gastrogel Syrup | Homeopathic Acidity, Gas & Heartburn Relief | NCM",
    metaDescription:
      "Gastrogel homeopathic antacid syrup (100 ml) for fast relief from hyperacidity, flatulence, sour belching, and acid reflux. Manufactured by New Century Medicine.",
    amazonUrl: "https://www.amazon.in/dp/B0D8FT982W",
  },
  {
    slug: "hysterliz",
    name: "Hysterliz Hand Sanitizer",
    tagline: "Kills 99.9% of Germs",
    form: "Hand Sanitizer",
    size: "100 ml",
    category: "Hygiene",
    description:
      "Hysterliz is a fast-acting, self-drying hand sanitizer with Aloe Vera and Glycerin that kills 99.9% of germs without water, leaving hands clean, soft, and refreshed.",
    fullDescription:
      "Formulated according to pharmaceutical antiseptic standards, Hysterliz contains 70% v/v pharma-grade alcohol for broad-spectrum protection against pathogenic bacteria and enveloped viruses. Enriched with natural moisturizers to prevent skin dryness even with frequent daily use.",
    symptoms: [
      "Hand contamination on the go",
      "Daily hygiene and travel sanitation",
      "Clinic and hospital hand asepsis",
      "Germ prevention during viral outbreaks",
    ],
    indications: [
      "Instant hand hygiene without soap or water",
      "Kills 99.9% of harmful bacteria and common germs",
      "Non-sticky, rapid-evaporating formula with moisturizing emollients",
    ],
    ingredients: [
      { name: "Isopropyl Alcohol (70% v/v)", purpose: "Fast broad-spectrum antimicrobial and antiseptic action." },
      { name: "Aloe Vera Extract", purpose: "Hydrates and protects sensitive epidermal layers from irritation." },
      { name: "Glycerin", purpose: "Maintains skin moisture and prevents dry, cracked hands." },
    ],
    dosage:
      "Dispense a coin-sized amount onto the palm. Rub hands thoroughly covering all surfaces, fingers, and nails until completely dry.",
    highlights: [
      "70% v/v alcohol formula killing 99.9% of germs",
      "Self-drying, zero-stickiness feel in seconds",
      "Infused with Aloe Vera & Glycerin to prevent dryness",
      "Pocket-friendly 100 ml flip-cap bottle",
    ],
    image: base("hysterliz", "hysterliz-front.png"),
    gallery: [
      base("hysterliz", "hysterliz-side.png"),
      base("hysterliz", "hysterliz-back.png"),
    ],
    seoTitle: "Hysterliz Hand Sanitizer 100ml | 99.9% Germ Protection | NCM",
    metaDescription:
      "Hysterliz 70% alcohol hand sanitizer (100 ml) with Aloe Vera. Kills 99.9% germs with no water needed. Quality certified by New Century Medicine.",
    amazonUrl: null,
  },
  {
    slug: "iron-super",
    name: "Iron Super Syrup",
    tagline: "Ideal Restorative Tonic",
    form: "Syrup",
    size: "200 ml",
    category: "Tonics",
    description:
      "Iron Super is a natural hematinic syrup formulated to enhance hemoglobin levels, support red blood cell synthesis, and overcome fatigue, anemia, and physical exhaustion.",
    fullDescription:
      "Unlike conventional synthetic iron preparations that trigger constipation and gastric upset, Iron Super utilizes bio-available homeopathic iron and tissue salts. Ferrum Phosphoricum oxygenates blood cells, while Cinchona and Lecithin nourish the central nervous system and restore depleted stamina.",
    symptoms: [
      "Iron deficiency anemia",
      "Chronic tiredness and low stamina",
      "Pale face and dark circles under eyes",
      "Shortness of breath on mild exertion",
      "Exhaustion during pregnancy or recovery",
      "Loss of focus and poor appetite",
    ],
    indications: [
      "Nutritional and iron-deficiency anemia",
      "General debility, weakness, and persistent physical exhaustion",
      "Convalescence following fever, blood loss, or prolonged illness",
      "Restorative tonic for growing teenagers, women, and the elderly",
    ],
    ingredients: [
      { name: "Ferrum Phosphoricum 3x", purpose: "Enhances hemoglobin formation and cell oxygenation." },
      { name: "Cinchona Officinalis Ø", purpose: "Restores vitality, appetite, and strength after exhaustion or fluid loss." },
      { name: "Lecithin 3x", purpose: "Boosts red blood cell count and nourishes brain and nerve tissue." },
      { name: "Calcarea Phosphorica 3x", purpose: "Promotes essential mineral assimilation and bone strength." },
    ],
    dosage:
      "Adults: 1-2 teaspoonfuls twice daily before meals. Children: 1 teaspoonful twice daily, or as directed by the physician.",
    highlights: [
      "Gentle hematinic: causes zero constipation or gastric burning",
      "Boosts hemoglobin, red blood cells & oxygen carrying capacity",
      "Restores energy and eliminates chronic daytime fatigue",
      "Pleasant taste, highly absorbable for adults and children",
    ],
    image: base("iron-super", "iron-super-front.png"),
    gallery: [
      base("iron-super", "iron-super-box.png"),
      base("iron-super", "iron-super-box-2.png"),
      base("iron-super", "iron-super-side.png"),
      base("iron-super", "iron-super-back.png"),
    ],
    seoTitle: "Iron Super Syrup | Homeopathic Anemia & Hemoglobin Tonic | NCM",
    metaDescription:
      "Iron Super homeopathic hematinic syrup (200 ml) for anemia, low hemoglobin, fatigue, and stamina. Non-constipating formula by New Century Medicine.",
    amazonUrl: "https://www.amazon.in/dp/B0D6LPX43G",
  },
  {
    slug: "leucodermine",
    name: "Leucodermine",
    tagline: "Oral Medicine for Leucoderma",
    form: "Oral Powder",
    size: "30 gm",
    category: "Skin Care",
    description:
      "Leucodermine is a specialized homeopathic oral powder formulation for vitiligo and leucoderma, targeting internal melanogenesis to restore melanin pigment in white skin patches.",
    fullDescription:
      "Formulated with Psoralea Corylifolia (Babchi) and Arsenicum Sulfuratum Flavum, Leucodermine addresses the deeper immunological and metabolic imbalances behind skin de-pigmentation. Designed to be taken internally alongside Leucodermol external drops for synergistic whole-body therapy.",
    symptoms: [
      "White skin patches (Vitiligo / Leucoderma)",
      "Loss of skin pigment on face, hands, and body",
      "Spreading de-pigmented spots",
      "Dry, dull, or peeling skin over white patches",
    ],
    indications: [
      "Leucoderma and vitiligo spots of varying duration",
      "Stimulates internal melanocytes to restart melanin synthesis",
      "Checks the spread of depigmented patches across the epidermis",
      "Supports skin cellular regeneration and healthy pigmentation tone",
    ],
    ingredients: [
      { name: "Psoralea Corylifolia Ø (Babchi)", purpose: "Rich in psoralens, stimulates melanocytes to synthesize melanin." },
      { name: "Arsenicum Sulfuratum Flavum 3x", purpose: "Foremost homeopathic constitutional remedy for leucoderma patches." },
      { name: "Hydrocotyle Asiatica Ø", purpose: "Promotes skin vascularization, collagen repair, and healthy epidermis." },
    ],
    dosage:
      "1-2 grams (using the scoop provided) with warm water twice daily before meals, or as directed by a homeopathic doctor.",
    highlights: [
      "Internally targets melanin reactivation in vitiligo patches",
      "Formulated with standardized Babchi & Arsenic Sulfuratum",
      "Pairs synergistically with Leucodermol external drops",
      "GMP-certified manufacturing under AYUSH standards",
    ],
    image: base("leucodermine", "leucodermine-30gm-front.png"),
    gallery: [
      base("leucodermine", "leucodermine-30gm-box.png"),
      base("leucodermine", "leucodermine-30gm-box-2.png"),
      base("leucodermine", "leucodermine-30gm-side.png"),
      base("leucodermine", "leucodermine-30gm-back.png"),
      base("leucodermine", "leucodermine-30gm-spoon.png"),
    ],
    seoTitle: "Leucodermine Powder | Homeopathic Vitiligo & Leucoderma Medicine | NCM",
    metaDescription:
      "Leucodermine oral homeopathic powder (30 gm) for vitiligo and leucoderma white patches. Stimulates melanin with Babchi and Arsenic Sulfuratum.",
    amazonUrl: "https://www.amazon.in/dp/B0D8H7QBN2",
  },
  {
    slug: "leucodermol",
    name: "Leucodermol",
    tagline: "External Medicine for Leucoderma",
    form: "External Drops / Lotion",
    size: "30 ml",
    category: "Skin Care",
    description:
      "Leucodermol is an external topical drop preparation for vitiligo and white skin spots. Applied directly onto depigmented areas to stimulate local melanocytes when exposed to mild morning sunlight.",
    fullDescription:
      "Designed as the external half of NCM's comprehensive Vitiligo Care protocol, Leucodermol delivers concentrated Babchi and botanical extracts directly to affected skin patches. Photo-sensitizing compounds encourage pigment migration from the borders toward the center of the patch.",
    symptoms: [
      "Depigmented white patches on skin",
      "Vitiligo spots on hands, legs, neck, or body",
      "Slow-responding depigmentation areas",
    ],
    indications: [
      "External topical therapy for vitiligo and leucoderma patches",
      "Enhances pigment revival when exposed to mild morning sun (heliotherapy)",
      "Combines with oral Leucodermine for comprehensive two-way results",
    ],
    ingredients: [
      { name: "Psoralea Corylifolia 3x", purpose: "Stimulates localized melanocyte activity in depigmented zones." },
      { name: "Arsenicum Sulfuratum Flavum 6x", purpose: "Stops perimeter expansion of leucoderma patches." },
      { name: "Chaulmoogra Herbal Extract", purpose: "Deeply nourishes dermal layers and soothes peeling skin." },
    ],
    dosage:
      "Apply 4-6 drops locally on the white patches using a clean cotton swab. Expose the treated area to mild morning sunlight (before 9 AM) for 5-10 minutes. Use once or twice daily.",
    highlights: [
      "Topical therapy with natural photo-stimulating botanicals",
      "Promotes repigmentation from patch edges inward",
      "Non-staining, gentle liquid for all skin types",
      "Complete duo when paired with Leucodermine oral powder",
    ],
    image: base("leucodermol", "leucodermol-front.png"),
    gallery: [
      base("leucodermol", "leucodermol-box.png"),
      base("leucodermol", "leucodermol-box-2.png"),
      base("leucodermol", "leucodermol-side.png"),
      base("leucodermol", "leucodermol-back.png"),
    ],
    seoTitle: "Leucodermol Drops | Topical Homeopathic Medicine for White Patches | NCM",
    metaDescription:
      "Leucodermol external drops (30 ml) for local application on vitiligo and leucoderma white spots. Formulated for photo-stimulated repigmentation.",
    amazonUrl: "https://www.amazon.in/dp/B0D8H9FZXP",
  },
  {
    slug: "pilex-super",
    name: "Pilex Super Syrup",
    tagline: "Medicine for All Types of Piles",
    form: "Syrup",
    size: "200 ml",
    category: "Piles Care",
    description:
      "Pilex Super is an internal homeopathic syrup formulated for hemorrhoids (piles), reducing venous engorgement, controlling bleeding, and easing painful rectal fissures and constipation.",
    fullDescription:
      "Pilex Super works systemically to reduce portal congestion and reinforce venous vascular tone. By strengthening hemorrhoidal vein walls and easing hard bowel movements, it shrinks pile masses, stops painful bleeding, and prevents chronicity.",
    symptoms: [
      "Bleeding piles and hemorrhoids",
      "Severe rectal pain and burning after stool",
      "Anal fissures and mucosal cuts",
      "Chronic constipation with hard dry stools",
      "Swollen pile mass and prolapse feeling",
    ],
    indications: [
      "Internal and external hemorrhoids (bleeding and non-bleeding)",
      "Anal fissures, tearing rectal pain, and tenesmus",
      "Portal congestion and chronic pelvic venous engorgement",
      "Relief from rectal itching, burning, and soreness",
    ],
    ingredients: [
      { name: "Aesculus Hippocastanum 3x", purpose: "Relieves dry, aching, and swollen hemorrhoidal veins and backache." },
      { name: "Collinsonia Canadensis 3x", purpose: "Decongests pelvic portal veins, resolves chronic constipation with piles." },
      { name: "Hamamelis Virginiana 3x", purpose: "Controls venous bleeding and relieves mucosal soreness." },
    ],
    dosage:
      "1-2 teaspoonfuls twice daily with lukewarm water after meals. In acute pain, 3 times daily or as prescribed by a physician.",
    highlights: [
      "Relieves pain, shrinks pile mass, and stops rectal bleeding",
      "Addresses the root cause: portal congestion & hard stools",
      "Non-habit forming, safe for long-term management",
      "Pairs with Piles Off drops for comprehensive relief",
    ],
    image: base("pilex-super", "pilex-super-front.png"),
    gallery: [
      base("pilex-super", "pilex-super-box.png"),
      base("pilex-super", "pilex-super-box-2.png"),
      base("pilex-super", "pilex-super-side.png"),
      base("pilex-super", "pilex-super-back.png"),
    ],
    seoTitle: "Pilex Super Syrup | Homeopathic Hemorrhoids & Piles Medicine | NCM",
    metaDescription:
      "Pilex Super syrup (200 ml) for bleeding and non-bleeding piles, fissures, and rectal burning. Formulated with Aesculus and Hamamelis by New Century Medicine.",
    amazonUrl: null,
  },
  {
    slug: "piles-off",
    name: "Piles Off Drops",
    tagline: "Helpful in Piles",
    form: "Drops",
    size: "30 ml",
    category: "Piles Care",
    description:
      "Piles Off is a fast-acting concentrated drop formulation that relieves acute rectal pain, anal spasms, itching, and swelling associated with hemorrhoids and fissures.",
    fullDescription:
      "Formulated for rapid sublingual or water-diluted absorption, Piles Off brings swift relief during acute flare-ups of piles. It eases painful sphincter spasms, accelerates fissure healing, and soothes inflammatory anal burning.",
    symptoms: [
      "Acute rectal burning and itching",
      "Painful defecation and sphincter spasm",
      "Anal fissures and bleeding hemorrhoids",
      "Soreness and congestion in anal area",
    ],
    indications: [
      "Acute relief from painful hemorrhoids and anal fissures",
      "Soothes severe burning, itching, and tenesmus in rectum",
      "Accelerates natural tissue recovery in anal fissures",
      "Compact dropper format for accurate, fast relief on the go",
    ],
    ingredients: [
      { name: "Aesculus Hippocastanum Ø", purpose: "Relieves sharp shooting rectal pains and congested hemorrhoids." },
      { name: "Hamamelis Virginiana Ø", purpose: "Stops active rectal oozing and bleeding, soothes tender veins." },
      { name: "Calendula Officinalis Ø", purpose: "Natural anti-inflammatory that accelerates mucosal tear healing." },
    ],
    dosage:
      "10-15 drops in a tablespoon of water 3 to 4 times a day. In acute pain, repeat every 2 hours until relief is obtained.",
    highlights: [
      "Fast action during acute pile flare-ups and painful bowel movements",
      "Soothes rectal burning and anal spasms swiftly",
      "Convenient pocket-size 30 ml dropper bottle",
      "Ideal companion to Pilex Super syrup",
    ],
    image: base("piles-off", "piles-off-front.png"),
    gallery: [
      base("piles-off", "piles-off-box.png"),
      base("piles-off", "piles-off-side.png"),
      base("piles-off", "piles-off-back.png"),
    ],
    seoTitle: "Piles Off Drops | Fast Relief from Piles Pain & Fissures | NCM",
    metaDescription:
      "Piles Off homeopathic drops (30 ml) for fast relief from hemorrhoidal pain, anal itching, fissures, and rectal burning. Made by New Century Medicine.",
    amazonUrl: "https://www.amazon.in/dp/B0D98TPJ5S",
  },
  {
    slug: "super-calcium",
    name: "Super Calcium Syrup",
    tagline: "With Gold & Ginseng",
    form: "Syrup",
    size: "200 ml",
    category: "Tonics",
    description:
      "Super Calcium is a premium homeopathic calcium syrup enriched with Gold (Aurum Metallicum), Ginseng, and biochemic tissue salts for bone density, dentition, and physical stamina.",
    fullDescription:
      "Super Calcium satisfies the elevated mineral demands of growing children, pregnant/lactating women, and aging adults. Organic forms of Calcarea Carbonica, Phosphorica, and Fluorica ensure maximum bio-absorption without kidney stones or constipation, while Ginseng boosts cellular energy.",
    symptoms: [
      "Calcium deficiency and weak bones",
      "Osteoporosis and frequent fractures",
      "Slow dentition and teething pain in kids",
      "Joint stiffness and muscular cramps",
      "Fatigue during pregnancy and lactation",
      "General physical debility in elderly",
    ],
    indications: [
      "Hypocalcemia, poor bone mineralization, and osteoporosis support",
      "Delayed walking, slow teething, and rickets in infants and children",
      "Daily calcium supplement during pregnancy, nursing, and menopause",
      "Restores stamina and muscle tone in physically exhausted individuals",
    ],
    ingredients: [
      { name: "Calcarea Carbonica 3x", purpose: "Bioavailable organic calcium derived from oyster shells, improves assimilation." },
      { name: "Calcarea Phosphorica 3x", purpose: "Essential mineral salt for bone growth, repair, and mineralization." },
      { name: "Calcarea Fluorica 3x", purpose: "Strengthens tooth enamel and restores tissue and ligament elasticity." },
      { name: "Ginseng Ø", purpose: "World-renowned adaptogen boosting stamina, vigor, and overall vitality." },
    ],
    dosage:
      "Adults: 2 teaspoonfuls twice daily after meals. Children: 1 teaspoonful twice daily, or as directed by the physician.",
    highlights: [
      "Organic bioavailable calcium: zero kidney stone risk, zero constipation",
      "Enriched with Ginseng for stamina and vitality",
      "Ideal daily tonic for growing children, mothers, and elderly",
      "Delicious taste ensures easy compliance for kids",
    ],
    image: base("super-calcium", "super-calcium-front.png"),
    gallery: [
      base("super-calcium", "super-calcium-box.png"),
      base("super-calcium", "super-calcium-back.png"),
    ],
    seoTitle: "Super Calcium Syrup with Ginseng | Bone Density & Growth Tonic | NCM",
    metaDescription:
      "Super Calcium homeopathic syrup (200 ml) with Ginseng and biochemic tissue salts for bone density, osteoporosis, teeth strength, and stamina.",
    amazonUrl: "https://www.amazon.in/dp/B0D94FCWYZ",
  },
  {
    slug: "centodol",
    name: "Centodol Syrup",
    tagline: "Cough Expectorant for All Types of Cough",
    form: "Syrup",
    size: "100 ml",
    category: "Cough & Cold",
    description:
      "Centodol is a homeopathic expectorant syrup for all types of cough, dry spasmodic coughing, chest congestion, bronchitis, and throat irritation, with zero drowsiness.",
    fullDescription:
      "Formulated with Vasaka (Justicia Adhatoda), Drosera, and Ipecacuanha, Centodol liquefies viscous bronchial phlegm, soothes the sensitive tracheal lining, and stops exhausting coughing spasms. Non-sedating and safe for children and working adults alike.",
    symptoms: [
      "Dry, hacking, tickling cough",
      "Wet, productive cough with chest congestion",
      "Spasmodic nocturnal cough fits",
      "Sore throat, hoarseness, and bronchitis",
      "Smoker's cough and pollution irritation",
    ],
    indications: [
      "Relief across all types of cough (dry, wet, allergic, asthmatic)",
      "Chest congestion, difficult expectoration, and bronchial mucus",
      "Throat irritation, tickling, and loss of voice from coughing",
      "Non-drowsy daytime relief and restful sleep without nighttime fits",
    ],
    ingredients: [
      { name: "Justicia Adhatoda Ø (Vasaka)", purpose: "Natural bronchodilator and expectorant, clears thick phlegm." },
      { name: "Drosera Rotundifolia 3x", purpose: "Relieves violent, paroxysmal, dry coughing fits and whooping cough." },
      { name: "Ipecacuanha 3x", purpose: "Relieves continuous rattling cough and nausea caused by trapped phlegm." },
      { name: "Belladonna 3x", purpose: "Soothes red, inflamed throat, dry tickling, and feverish cough." },
    ],
    dosage:
      "Adults: 1-2 teaspoonfuls 3 times a day with warm water. Children: 1 teaspoonful 3 times a day, or as directed by a doctor.",
    highlights: [
      "100% non-drowsy: safe for drivers, students, and working adults",
      "Effective for both dry tickling cough and wet congested cough",
      "Soothes inflamed throat and relieves chest tightness",
      "Gentle botanical formula safe for children and elderly",
    ],
    image: base("centodol", "centodol-front.png"),
    gallery: [
      base("centodol", "centodol-box.png"),
      base("centodol", "centodol-side.png"),
      base("centodol", "centodol-back.png"),
      base("centodol", "centodol-group.png"),
    ],
    seoTitle: "Centodol Syrup | Non-Drowsy Homeopathic Cough Expectorant | NCM",
    metaDescription:
      "Centodol homeopathic cough syrup (100 ml) for dry, wet, and allergic cough. Non-drowsy formula with Vasaka and Drosera by New Century Medicine.",
    amazonUrl: "https://www.amazon.in/dp/B0D8ZXM66N",
  },
  {
    slug: "regulex",
    name: "Regulex Drops",
    tagline: "Helpful in Regulating Menses",
    form: "Drops",
    size: "30 ml",
    category: "Women's Care",
    description:
      "Regulex is a targeted homeopathic drop formulation for irregular, delayed, or suppressed menstrual cycles, PCOS cycle irregularity, and painful menses.",
    fullDescription:
      "Regulex stimulates natural uterine and ovarian harmony without artificial hormones. Senecio Aureus and Pulsatilla gently stimulate the body's natural cycle timing, helping women with irregular cycles, scanty flow, or stress-induced missed periods regain normal rhythm.",
    symptoms: [
      "Irregular and delayed periods",
      "Suppressed or scanty menstrual flow",
      "PCOS-related cycle irregularities",
      "Menstrual delays due to stress or travel",
      "Premenstrual pelvic heaviness",
    ],
    indications: [
      "Amenorrhea and oligomenorrhea (missed or scanty periods)",
      "Cycle irregularity in young women and adolescents",
      "Stimulates normal cyclic flow without hormonal side effects",
      "Eases premenstrual tension and pelvic heaviness",
    ],
    ingredients: [
      { name: "Senecio Aureus Ø", purpose: "Prime remedy for delayed or suppressed menses and pelvic fullness." },
      { name: "Pulsatilla Nigricans Ø", purpose: "Restores delayed flow triggered by emotional stress or cold." },
      { name: "Pinus Lambertiana 3x", purpose: "Encourages uterine muscle tone and natural cyclic menstruation." },
    ],
    dosage:
      "10-15 drops in half a cup of warm water 3 times a day before meals. Continue for 2-3 cycles for lasting regulation.",
    highlights: [
      "Non-hormonal, natural regulator for menstrual timing",
      "Safe and non-habit forming for women of all ages",
      "Compact 30 ml bottle for easy discrete carrying",
      "Addresses irregular cycles and scanty flow effectively",
    ],
    image: base("regulex", "regulex-front.png"),
    gallery: [
      base("regulex", "regulex-box.png"),
      base("regulex", "regulex-box-2.png"),
      base("regulex", "regulex-box-3.png"),
      base("regulex", "regulex-back.png"),
      base("regulex", "regulex-front-2.png"),
    ],
    seoTitle: "Regulex Drops | Homeopathic Medicine for Irregular Periods & PCOS | NCM",
    metaDescription:
      "Regulex drops (30 ml) for regularizing delayed, missed, and scanty periods naturally. Safe non-hormonal formula by New Century Medicine.",
    amazonUrl: "https://www.amazon.in/dp/B0DB63HR7Z",
  },
  {
    slug: "vitagin-forte",
    name: "Vitagin Forte Drops",
    tagline: "Super Hi-Power Drops",
    form: "Drops",
    size: "30 ml",
    category: "Vitality",
    description:
      "Vitagin Forte is a power-packed adaptogenic vitality drop formulation designed to overcome physical fatigue, mental exhaustion, burnout, lack of focus, and age-related weakness.",
    fullDescription:
      "Formulated with world-renowned natural energizers like Ginseng, Damiana, and Avena Sativa, Vitagin Forte combats modern lifestyle fatigue and brain fog. It rejuvenates the nervous system, supports healthy blood flow, and restores stamina and mental focus safely.",
    symptoms: [
      "Chronic physical tiredness and lack of stamina",
      "Mental exhaustion, brain fog, and poor concentration",
      "Stress burnout and nervous irritability",
      "General debility in elderly and convalescents",
      "Loss of physical drive and vitality",
    ],
    indications: [
      "Physical and mental exhaustion resulting from prolonged stress or work",
      "Nervous debility, memory fatigue, and lack of alertness",
      "Vitality booster for men and women experiencing low energy",
      "Restores vigor, stamina, and sound sleep after illness",
    ],
    ingredients: [
      { name: "Ginseng Ø", purpose: "Improves cellular energy, enhances stamina, and combats physical fatigue." },
      { name: "Damiana Ø", purpose: "Invigorating tonic for the nervous system, lifts energy and mental mood." },
      { name: "Avena Sativa Ø (Wild Oat)", purpose: "Calms nervous tension, relieves stress insomnia, and restores strength." },
      { name: "Acidum Phosphoricum 3x", purpose: "Specific remedy for severe mental exhaustion, grief, and physical burnout." },
    ],
    dosage:
      "10-15 drops in a little water twice daily after meals, or as directed by a healthcare physician.",
    highlights: [
      "Super hi-power adaptogenic formula with Ginseng & Damiana",
      "Rapidly combats physical fatigue and mental burnout",
      "Zero caffeine crashes, safe for daily stamina support",
      "High concentration 30 ml dropper bottle",
    ],
    image: base("vitagin-forte", "vitagin-forte-front.png"),
    gallery: [
      base("vitagin-forte", "vitagin-forte-box.png"),
      base("vitagin-forte", "vitagin-forte-box-2.png"),
      base("vitagin-forte", "vitagin-forte-side.png"),
      base("vitagin-forte", "vitagin-forte-back.png"),
    ],
    seoTitle: "Vitagin Forte Drops | Super Hi-Power Vitality & Energy Drops | NCM",
    metaDescription:
      "Vitagin Forte homeopathic vitality drops (30 ml) with Ginseng and Damiana for physical stamina, mental focus, fatigue, and stress relief.",
    amazonUrl: null,
  },
  {
    slug: "wormcon",
    name: "Wormcon Syrup",
    tagline: "For All Types of Worms & Constipation",
    form: "Syrup",
    size: "100 ml",
    category: "Digestive Care",
    description:
      "Wormcon is a gentle, highly effective homeopathic deworming syrup for children and adults. Safely expels roundworms, pinworms, and threadworms, relieving abdominal colic, nighttime teeth grinding, and anal itching.",
    fullDescription:
      "Intestinal worm infestations cause severe nutritional loss, stomach aches, dark eye circles, and bruxism in young children. Wormcon utilizes classical homeopathic anti-parasitic remedies (Cina, Teucrium, Santoninum) that alter the intestinal environment to expel worms without stomach pain, purging, or chemical toxicity.",
    symptoms: [
      "Stomach worm infestation (pinworms, roundworms)",
      "Teeth grinding during sleep (bruxism) in children",
      "Constant itching at the nose or anus",
      "Abdominal cramping and bloating around navel",
      "Ravenous hunger alternating with poor appetite",
      "Irritability and restless sleep in children",
    ],
    indications: [
      "Intestinal parasite infestations in kids and adults (pinworms, roundworms, hookworms)",
      "Nocturnal teeth-grinding, tossing in bed, and nightmares caused by worms",
      "Intense anal itching, especially at bedtime",
      "Worm-induced constipation, abdominal colic, and poor nutrient absorption",
    ],
    ingredients: [
      { name: "Cina 3x", purpose: "Foremost homeopathic remedy for worm colic, irritability, and nose-rubbing." },
      { name: "Teucrium Marum Verum 3x", purpose: "Eradicates pinworms (threadworms) and stops severe rectal itching." },
      { name: "Santoninum 3x", purpose: "Expels roundworms and cleanses intestinal tract of parasitic toxins." },
    ],
    dosage:
      "Children: 5-8 drops (or half teaspoon) in water twice daily for 5-7 days. Adults: 10-15 drops (or 1 teaspoonful) twice daily. Repeat after 2 weeks to prevent reinfection.",
    highlights: [
      "Safe, natural deworming: causes no stomach pain, nausea, or purging",
      "Stops nighttime teeth grinding and anal itching swiftly",
      "Gentle formula specially crafted for kids and whole family",
      "Available on Amazon India and authorized medical stores",
    ],
    image: base("wormcon", "wormcon-front.png"),
    gallery: [
      base("wormcon", "wormcon-box.png"),
      base("wormcon", "wormcon-box-2.png"),
      base("wormcon", "wormcon-back.png"),
    ],
    seoTitle: "Wormcon Syrup | Homeopathic Deworming Medicine for Kids & Adults | NCM",
    metaDescription:
      "Wormcon homeopathic syrup (100 ml) for all types of intestinal worms, pinworms, teeth grinding in sleep, and anal itching. Safe dewormer by New Century Medicine.",
    amazonUrl: "https://www.amazon.in/dp/B0DB63WZ14",
  },
];

export const categories = Array.from(new Set(products.map((p) => p.category))).sort();

// List of top searchable symptoms across all formulations
export const allSymptoms = Array.from(
  new Set(products.flatMap((p) => p.symptoms))
).sort();

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsBySymptom(symptomKeyword: string): Product[] {
  const kw = symptomKeyword.toLowerCase();
  return products.filter((p) =>
    p.symptoms.some((s) => s.toLowerCase().includes(kw)) ||
    p.indications.some((i) => i.toLowerCase().includes(kw)) ||
    p.description.toLowerCase().includes(kw)
  );
}
