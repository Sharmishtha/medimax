/**
 * Site content, sourced from the Medimax Drive folder ("Content",
 * "Doctor details.txt", contact notes). Edit here to update the website.
 */

const PHONE_DIGITS = "918290269412";

export const HOSPITAL = {
  name: "Medimax Hospital",
  url: "https://medimaxhospitals.in",
  domain: "medimaxhospitals.in",
  summary:
    "A 100-bed multi-specialty hospital in Hanumangarh with 24-hour emergency care, modular operation theatres and specialist doctors — premium care at affordable prices.",
  phoneDisplay: "+91 82902 69412",
  phoneHref: `tel:+${PHONE_DIGITS}`,
  whatsappHref: `https://wa.me/${PHONE_DIGITS}`,
  opdTimings: ["10:00 am – 2:30 pm", "5:00 pm – 7:00 pm"],
  address: [
    "Shri Kumar City, Near Hanuman Mandir,",
    "Town–Junction Road, Hanumangarh,",
    "Rajasthan – 335513, India",
  ],
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Medimax+Hospital+Shri+Kumar+City+Town+Junction+Road+Hanumangarh",
  instagramHref: "https://www.instagram.com/medimax_hospital",
  instagramHandle: "@medimax_hospital",
  openingYear: 2027,
};

export function whatsappLink(message: string): string {
  return `${HOSPITAL.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const JOURNEY = [
  {
    year: "1985",
    name: "Gupta Hospital",
    text: "Where it began — a trusted family hospital serving Hanumangarh for over 30 years.",
    tone: "blue",
  },
  {
    year: "2018",
    name: "Gupta Life Care Hospital",
    text: "Renovated and upgraded, with new specialists joining the team.",
    tone: "teal",
  },
  {
    year: "2027",
    name: "Medimax Hospital",
    text: "More super-specialists and a bigger, better space — a one-stop destination for complete care.",
    tone: "magenta",
  },
] as const;

export type Tone = "blue" | "teal" | "magenta" | "orange";

export const TONES: Record<Tone, { text: string; bg: string; border: string }> = {
  blue: { text: "text-blue", bg: "bg-blue-tint", border: "border-blue" },
  teal: { text: "text-teal", bg: "bg-teal-tint", border: "border-teal" },
  magenta: { text: "text-magenta", bg: "bg-magenta-tint", border: "border-magenta" },
  orange: { text: "text-orange", bg: "bg-orange-tint", border: "border-orange" },
};

export interface Doctor {
  slug: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  photo?: string;
}

export const DOCTORS: Record<string, Doctor> = {
  "ashok-gupta": {
    slug: "ashok-gupta",
    name: "Dr. Ashok Gupta",
    role: "Senior Pediatrician",
    credentials: "MD Pediatrics · 40+ years of experience",
    bio: "Providing experienced medical care for infants, children and adolescents.",
  },
  "aishwary-gupta": {
    slug: "aishwary-gupta",
    name: "Dr. Aishwary Gupta",
    role: "Internal Medicine · Critical Care & Diabetes Specialist",
    credentials: "MD Internal Medicine · 11+ years of experience",
    bio: "Expertise in adult medical conditions, diabetes management and critical care.",
  },
  "shreya-agrawal": {
    slug: "shreya-agrawal",
    name: "Dr. Shreya Agrawal",
    role: "Dermatologist · Skin, Hair & Aesthetic Specialist",
    credentials:
      "MD Dermatology · Fellowship in Lasers & Aesthetics · 11+ years of experience",
    bio: "Specialized care for skin and hair concerns, laser treatments and aesthetic dermatology.",
    photo: "/images/dr-shreya-agrawal.jpg",
  },
};

/** One part of a procedure, e.g. HydraFacial within "HydraFacial & Medical Facials". */
export interface ProcedurePart {
  name: string;
  tagline?: string;
  text?: string[];
  idealFor?: string;
  downtime?: string;
}

/** Details shown when a procedure is opened on its specialty page. */
export interface ProcedureDetail extends Omit<ProcedurePart, "name"> {
  listTitle?: string;
  list?: string[];
  textAfter?: string[];
  parts?: ProcedurePart[];
}

export interface Specialty {
  slug: string;
  name: string;
  line: string;
  tone: Tone;
  doctors: string[];
  services: string[];
  procedures: string[];
  /** Optional details per procedure, keyed by the exact procedure name. */
  procedureDetails?: Record<string, ProcedureDetail>;
}

/** Procedure details for Dermatology & Aesthetics, from the "V2 changes log" (Dec 2026). */
const DERMATOLOGY_PROCEDURES: Record<string, ProcedureDetail> = {
  "HydraFacial & Medical Facials": {
    parts: [
      {
        name: "HydraFacial",
        tagline: "Hydrate • Cleanse • Glow",
        text: [
          "A multi-step facial that deeply cleanses, gently exfoliates and hydrates the skin, leaving it fresh, smooth and radiant.",
        ],
        idealFor:
          "Dull, dehydrated, tired-looking skin and most skin types seeking a refreshing facial.",
        downtime: "Usually none; routine activities can generally be resumed immediately.",
      },
      {
        name: "OxyGeneo Facial",
        tagline: "Oxygenate • Revitalise • Brighten",
        text: [
          "A skin-rejuvenating facial that combines gentle exfoliation, oxygenation and infusion of nourishing ingredients for refreshed, glowing-looking skin.",
        ],
        idealFor: "Dull, tired-looking skin and those seeking a refreshed complexion.",
        downtime: "Minimal to none; mild temporary redness may occur.",
      },
      {
        name: "Pumpkin Peel Facial",
        tagline: "Exfoliate • Brighten • Smooth",
        text: [
          "A pumpkin-enzyme-based peel that gently exfoliates the skin, helps remove surface build-up and improves the appearance of dull, uneven texture.",
        ],
      },
    ],
  },
  "Chemical Peels": {
    text: [
      "A dermatologist-selected skin treatment that gently exfoliates the skin, helping improve dullness, uneven skin tone, pigmentation and acne-related concerns. Chemical peels support skin renewal and leave your complexion looking smoother, fresher and more radiant.",
    ],
    idealFor: "Dull skin, uneven tone, selected pigmentation concerns, acne and rough texture.",
    downtime:
      "Depends on the type and strength of the peel. Some peels have no visible peeling, while others may cause mild flaking for a few days. Your dermatologist will select the peel according to your skin's needs.",
  },
  "Laser Toning & Carbon Laser Facial": {
    parts: [
      {
        name: "Laser Glow Toning",
        tagline: "Brighten • Even • Illuminate",
        text: [
          "An advanced Q-switched Nd:YAG laser treatment that targets excess pigmentation to help improve uneven skin tone and reveal a brighter-looking complexion.",
        ],
        idealFor:
          "Selected cases of tanning, uneven skin tone, freckles and superficial pigmentation, after dermatologist assessment.",
        downtime: "Usually minimal. Temporary redness or mild sensitivity may occur.",
      },
      {
        name: "Carbon Glow Facial",
        tagline: "Purify • Refine • Refresh",
        text: [
          "A carbon-based laser facial using Q-switched Nd:YAG technology to help improve the appearance of excess oil, enlarged pores and uneven skin texture.",
        ],
        idealFor: "Oily, congested or dull-looking skin and those seeking a refreshed appearance.",
        downtime: "Minimal. Mild temporary redness may occur.",
      },
    ],
  },
  "Laser Hair Reduction": {
    text: ["Experience long-term reduction in unwanted hair with advanced diode laser technology."],
    listTitle: "We offer laser hair reduction for:",
    list: [
      "Face and upper lip",
      "Chin and jawline",
      "Underarms",
      "Arms and legs",
      "Bikini area",
      "Full body",
    ],
    textAfter: [
      "Our LightSheer Desire diode laser system offers a technology-based approach to long-term hair reduction, with treatment parameters selected according to individual skin and hair characteristics.",
    ],
  },
  "Fractional CO₂ Laser": {
    tagline: "Resurface • Refine • Renew",
    text: [
      "A fractional laser treatment that creates controlled microscopic channels in the skin to stimulate renewal and improve skin texture and scars.",
    ],
    idealFor: "Acne scars, selected scars, fine lines, uneven skin texture and stretch marks.",
    downtime:
      "Usually several days of redness, swelling and skin peeling; recovery depends on treatment intensity.",
  },
  "Q-Switched Nd:YAG Laser Treatments": {
    listTitle: "Used for:",
    list: [
      "Laser toning",
      "Selected pigmentation concerns",
      "Carbon laser facial",
      "Selected pigment and tattoo-related indications, where appropriate",
    ],
  },
  "Microneedling Radiofrequency (MNRF)": {
    tagline: "Smoother Skin. Firmer-Looking Texture.",
    text: [
      "MNRF combines fine microneedles with radiofrequency energy to target selected concerns related to skin texture and firmness.",
      "It may help improve the appearance of acne scars, enlarged pores, fine lines and mild skin laxity.",
      "A versatile treatment for skin rejuvenation and texture improvement.",
    ],
  },
  "PRP & GFC Hair Therapy": {
    parts: [
      {
        name: "GFC – Growth Factor Concentrate",
        tagline: "Advanced Hair Restoration Support",
        text: [
          "GFC is a regenerative hair treatment prepared from your own blood.",
          "The concentrated growth factors are used to support hair follicles and may help improve hair density in suitable patients with hair thinning.",
          "A personalised hair restoration plan may include GFC along with medical hair-loss management.",
        ],
      },
      {
        name: "PRP – Platelet-Rich Plasma",
        tagline: "Your Blood. Your Hair Restoration Journey.",
        text: [
          "PRP uses platelet-rich plasma prepared from your own blood.",
          "It is used in selected patients as a supportive treatment for hair thinning and certain hair-loss conditions.",
          "PRP may help improve hair density and hair quality when combined with appropriate medical treatment.",
        ],
      },
    ],
  },
  "Exosome Hair Treatment": {
    parts: [
      {
        name: "Dutexome Exosome Hair Therapy",
        tagline: "Nourish • Strengthen • Regrow",
        text: [
          "An advanced scalp treatment combining exosomes with Dutexome, a formulation containing dutasteride, copper tripeptide and Vitamin B complex, to support hair follicle health and help manage hair thinning.",
        ],
        idealFor:
          "Selected cases of hair thinning, pattern hair loss and weakened hair density, following dermatologist assessment.",
        downtime: "Minimal. Temporary redness, tenderness or small injection marks may occur.",
      },
    ],
  },
  "Hair Transplantation": {
    tagline: "Restore Hair. Rebuild Confidence.",
    text: [
      "Hair transplantation is a surgical hair restoration procedure for suitable candidates experiencing hair loss or baldness.",
      "Healthy hair follicles are carefully transferred from a donor area to areas affected by hair thinning or hair loss.",
      "A detailed consultation helps assess hair loss pattern, donor hair availability and suitability for the procedure.",
      "Our approach focuses on natural-looking hairline design, careful planning and personalised hair restoration.",
    ],
  },
  "Botox Treatment": {
    tagline: "Wrinkle Reduction",
    text: [
      "Botulinum toxin (Botox) treatments for selected expression lines and facial ageing concerns.",
      "Treatment is planned according to facial anatomy, muscle movement and individual expectations.",
    ],
  },
  "HIFU Skin Tightening": {
    tagline: "Skin Tightening & Facial Contouring",
    text: [
      "For concerns related to skin laxity, loss of firmness and facial contour.",
      "HIFU treatment may help improve the appearance of mild to moderate skin laxity in appropriately selected patients.",
      "It can improve your jawline, double chin and puffy eyes, and give you that lifted appearance.",
    ],
  },
  "PDRN Skin Rejuvenation": {
    text: [
      "PDRN-based treatments are used in selected patients as part of skin rejuvenation protocols. Treatment suitability and expected benefits are discussed during consultation.",
      "It improves skin elasticity, fine lines, dark circles and skin quality.",
    ],
  },
  "Skin Boosters & Profhilo": {
    tagline: "Hydration • Radiance • Rejuvenation",
    text: [
      "Skin boosters and Profhilo are injectable treatments that improve skin hydration, elasticity and overall quality from within. They deliver hydrating ingredients, primarily hyaluronic acid, into the skin to improve skin texture, restore a healthy glow, and reduce the appearance of fine lines and early signs of ageing.",
    ],
    idealFor: "Dull, dehydrated skin, fine lines, crepey skin and loss of skin elasticity.",
    downtime: "Minimal. Mild swelling, redness or small injection-site bumps may persist for 1–3 days.",
  },
  "Subcision & TCA CROSS for Acne Scars": {
    text: [
      "Acne scars can affect skin texture and confidence. We offer combination treatments depending on the type, depth and severity of scarring.",
    ],
    listTitle: "Treatment options:",
    list: [
      "Subcision",
      "Microneedling Radiofrequency (MNRF)",
      "TCA CROSS",
      "Fractional CO₂ laser",
      "Combination acne scar procedures",
    ],
  },
  "White Hair Removal (Electrolysis)": {
    text: [
      "Electrolysis is a method of permanent hair removal that treats individual hair follicles using a fine probe and controlled electrical energy. It is especially useful for white, grey and light-coloured hair, which does not respond well to laser hair reduction.",
    ],
    idealFor: "White, grey and light-coloured unwanted facial or body hair.",
    downtime: "Minimal; temporary redness or slight swelling may occur.",
  },
  "Minor Dermatological Procedures": {
    list: [
      "Xanthelasma management and removal",
      "Earlobe repair",
      "Skin tag removal",
      "Stretch marks treatment",
      "Selected benign skin lesion procedures",
    ],
  },
};

export const SPECIALTIES: Specialty[] = [
  {
    slug: "internal-medicine",
    name: "Internal Medicine",
    line: "Diabetes, blood pressure, thyroid, fevers and long-term care for adults.",
    tone: "blue",
    doctors: ["aishwary-gupta"],
    services: [
      "Diabetes Management",
      "Hypertension & Blood Pressure Control",
      "Thyroid Disorders",
      "Fever & Infectious Diseases",
      "Heart & Respiratory Conditions",
      "Gastrointestinal Disorders",
      "Kidney & Liver Diseases",
      "Lifestyle & Metabolic Disorders",
      "Critical Care Management",
      "Emergency Medical Care",
      "Preventive Health Check-ups",
      "Chronic Disease Management",
    ],
    procedures: [
      "ECG (Electrocardiogram)",
      "Nebulization Therapy",
      "Intravenous (IV) Medication & Fluid Therapy",
      "Blood Pressure & Blood Glucose Monitoring",
      "Diabetic Foot Assessment",
      "Diabetic Complication Screening",
      "Oxygen Therapy",
      "Emergency Stabilization",
      "Critical Care Monitoring",
      "Arterial Blood Gas (ABG) Analysis",
      "Central Venous Catheterization",
      "Endotracheal Intubation",
    ],
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    line: "Newborn care, vaccination, growth monitoring and childhood illness.",
    tone: "teal",
    doctors: ["ashok-gupta"],
    services: [
      "Newborn & Infant Care",
      "Child Growth & Development Monitoring",
      "Vaccination & Immunization",
      "Fever & Common Childhood Illnesses",
      "Pediatric Infections & Allergies",
      "Nutrition & Feeding Guidance",
      "Respiratory & Gastrointestinal Disorders",
      "Childhood Asthma Management",
      "Developmental Assessment",
      "Adolescent Health Care",
      "Newborn Care & Follow-up",
      "Pediatric Emergency Assessment",
    ],
    procedures: [],
  },
  {
    slug: "gynecology",
    name: "Gynecology",
    line: "Pregnancy, delivery and women’s health.",
    tone: "magenta",
    doctors: [],
    services: [],
    procedures: [],
  },
  {
    slug: "critical-care-anaesthesia",
    name: "Critical Care & Anaesthesia",
    line: "ICU care and round-the-clock emergency support.",
    tone: "orange",
    doctors: ["aishwary-gupta"],
    services: [],
    procedures: [],
  },
  {
    slug: "ent",
    name: "ENT",
    line: "Ear, nose and throat care for all ages.",
    tone: "blue",
    doctors: [],
    services: [],
    procedures: [],
  },
  {
    slug: "dermatology-aesthetics",
    name: "Dermatology & Aesthetics",
    line: "Skin, hair, lasers and aesthetic treatments.",
    tone: "magenta",
    doctors: ["shreya-agrawal"],
    services: [
      "Medical Dermatology",
      "Acne & Acne Scar Management",
      "Pigmentation & Melasma Treatment",
      "Hair Fall & Scalp Disorders",
      "Skin Allergies & Infections",
      "Laser Hair Reduction",
      "Anti-Ageing & Skin Rejuvenation",
      "Aesthetic & Bridal Skin Care",
      "Nail Disorders",
    ],
    procedures: [
      "HydraFacial & Medical Facials",
      "Chemical Peels",
      "Laser Toning & Carbon Laser Facial",
      "Laser Hair Reduction",
      "Fractional CO₂ Laser",
      "Q-Switched Nd:YAG Laser Treatments",
      "Microneedling Radiofrequency (MNRF)",
      "PRP & GFC Hair Therapy",
      "Exosome Hair Treatment",
      "Hair Transplantation",
      "Botox Treatment",
      "HIFU Skin Tightening",
      "PDRN Skin Rejuvenation",
      "Skin Boosters & Profhilo",
      "Subcision & TCA CROSS for Acne Scars",
      "White Hair Removal (Electrolysis)",
      "Minor Dermatological Procedures",
    ],
    procedureDetails: DERMATOLOGY_PROCEDURES,
  },
  {
    slug: "general-surgery",
    name: "General Surgery",
    line: "Planned and emergency surgery in modular operation theatres.",
    tone: "teal",
    doctors: [],
    services: [],
    procedures: [],
  },
  {
    slug: "orthopaedics",
    name: "Orthopaedics",
    line: "Bones, joints, fractures and mobility.",
    tone: "orange",
    doctors: [],
    services: [],
    procedures: [],
  },
];

/** Only figures that are confirmed; add patients served / surgeries once real numbers arrive. */
export const IMPACT: { value: string; label: string; tone: Tone }[] = [
  { value: "40+", label: "years of service", tone: "blue" },
  { value: "100", label: "beds", tone: "teal" },
  { value: "8", label: "specialties under one roof", tone: "magenta" },
  { value: "24×7", label: "emergency care", tone: "orange" },
];

export const GALLERY: { src: string; caption: string; wide?: boolean }[] = [
  { src: "/images/building-front.jpg", caption: "Medimax Hospital — front elevation", wide: true },
  { src: "/images/reception.jpg", caption: "Reception & waiting lounge" },
  { src: "/images/reception-lounge.jpg", caption: "Main reception" },
  { src: "/images/emergency.jpg", caption: "Emergency department" },
  { src: "/images/icu.jpg", caption: "Intensive care unit" },
  { src: "/images/single-room.jpg", caption: "Single patient room" },
  { src: "/images/single-room-2.jpg", caption: "Single patient room" },
  { src: "/images/nursing-station.jpg", caption: "Nursing station" },
  { src: "/images/pharmacy.jpg", caption: "Pharmacy" },
  { src: "/images/corridor.jpg", caption: "Ward corridor" },
  { src: "/images/building-corner.jpg", caption: "Medimax Hospital — night view" },
];
