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

/** A block of text and lists inside a department section. */
export interface InfoGroup {
  title?: string;
  text?: string[];
  listTitle?: string;
  list?: string[];
  listTitle2?: string;
  list2?: string[];
  textAfter?: string[];
}

/** Longer department write-up shown on a specialty page. */
export interface DepartmentInfo {
  eyebrow: string;
  tagline: string;
  intro: string[];
  sections: { title: string; text?: string[]; groups: InfoGroup[]; textAfter?: string[] }[];
  doctor?: { name: string; credentials: string; text: string[] };
  whyChoose: string[];
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string[]; footnote?: string };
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
  /** Optional longer department write-up. */
  info?: DepartmentInfo;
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

/** Department write-up for Dermatology & Aesthetics, from the "V2 changes log" (Dec 2026). */
const DERMATOLOGY_INFO: DepartmentInfo = {
  eyebrow: "Skin, Hair, Laser & Aesthetic Dermatology",
  tagline: "Healthy Skin. Healthy Hair. Confident You.",
  intro: [
    "At Medimax Hospital, our Department of Dermatology & Aesthetics offers comprehensive care for skin, hair and nail concerns, along with advanced laser and aesthetic treatments.",
    "From treating everyday skin conditions to addressing hair loss, acne scars, pigmentation, ageing and skin laxity, we combine medical expertise, modern technology and personalised treatment plans to help you achieve healthier-looking skin and hair.",
    "Our approach focuses on understanding your concerns, identifying their underlying causes and recommending treatments suited to your individual needs.",
  ],
  sections: [
    {
      title: "Skin Care & Medical Dermatology",
      text: ["Comprehensive diagnosis and treatment of common and complex skin conditions."],
      groups: [
        {
          title: "Acne & Pimples",
          text: [
            "Acne can affect people at different ages and may leave behind stubborn marks and scars. We offer personalised treatment plans to manage active acne, prevent recurrence and improve skin texture.",
          ],
          listTitle: "Treatments include:",
          list: [
            "Medical acne management",
            "Chemical peels & comedone extraction",
            "Acne scar treatments",
          ],
        },
        {
          title: "Pigmentation & Uneven Skin Tone",
          text: [
            "Dark spots, tanning and uneven skin tone can develop due to sun exposure, hormonal changes and other skin conditions. Treatment is tailored to the type and depth of pigmentation.",
          ],
          listTitle: "Conditions include:",
          list: [
            "Melasma",
            "Sun spots and freckles",
            "Post-acne pigmentation",
            "Facial tanning",
            "Uneven skin tone",
            "Dark patches and age spots",
            "Lip pigmentation",
          ],
          textAfter: [
            "Treatment options: medical skincare, chemical peels, laser toning, Q-switched Nd:YAG laser and other condition-specific procedures.",
          ],
        },
        {
          title: "Acne Scars & Skin Texture",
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
        {
          title: "Anti-Ageing & Skin Rejuvenation",
          text: [
            "Healthy-looking skin is not just about reducing wrinkles. It is also about improving skin quality, texture, firmness and radiance.",
          ],
          listTitle: "Concerns addressed:",
          list: [
            "Fine lines and wrinkles",
            "Loose and sagging skin",
            "Dull and tired-looking skin",
            "Loss of skin firmness",
            "Enlarged pores",
            "Uneven skin texture",
            "Age-related skin changes",
          ],
          listTitle2: "Treatment options:",
          list2: [
            "Botox for selected expression lines",
            "Skin boosters & Profhilo",
            "HIFU skin tightening",
            "MNRF",
            "Laser skin rejuvenation",
            "Chemical peels",
            "PRP and other skin rejuvenation procedures",
          ],
        },
        {
          title: "Sensitive Skin & Other Skin Conditions",
          text: ["We provide medical evaluation and management for various skin disorders."],
          listTitle: "Conditions include:",
          list: [
            "Eczema and dermatitis",
            "Urticaria (hives)",
            "Psoriasis",
            "Fungal skin infections",
            "Bacterial and viral skin infections",
            "Rosacea",
            "Itching and skin allergies",
            "Warts and skin tags",
            "Moles and other skin growths",
            "Excessive sweating",
            "Skin lumps and lesions",
          ],
        },
        {
          title: "Stretch Marks & Skin Scars",
          text: [
            "Stretch marks and scars may develop following pregnancy, weight changes, growth spurts, injuries or surgery.",
          ],
          listTitle: "Treatment options:",
          list: [
            "Microneedling Radiofrequency",
            "Fractional CO₂ laser",
            "Other selected skin resurfacing procedures",
          ],
        },
        {
          title: "Other Skin Procedures",
          list: [
            "Xanthelasma management and removal",
            "Earlobe repair",
            "Skin tag removal",
            "Selected benign skin lesion procedures",
          ],
        },
      ],
    },
    {
      title: "Hair & Scalp Treatments",
      text: [
        "Healthy hair begins with understanding the reason behind hair loss. We offer evaluation and personalised treatment for different types of hair and scalp disorders.",
      ],
      groups: [
        {
          title: "Hair Fall & Hair Thinning",
          text: [
            "Hair fall can occur due to nutritional deficiencies, hormonal changes, genetics, stress and medical conditions.",
          ],
          listTitle: "Treatment options:",
          list: [
            "Medical hair loss management",
            "Nutritional and scalp assessment by trichoscopy",
            "PRP (Platelet-Rich Plasma)",
            "GFC (Growth Factor Concentrate)",
            "Dutasteride-based hair therapy, where appropriate",
            "Personalised hair restoration plans",
            "Hair transplantation",
          ],
        },
        {
          title: "Dandruff & Scalp Disorders",
          text: ["We diagnose and manage common scalp conditions that can affect hair and scalp health."],
          listTitle: "Conditions include:",
          list: [
            "Dandruff",
            "Seborrhoeic dermatitis",
            "Scalp psoriasis",
            "Itchy scalp",
            "Scalp infections",
            "Alopecia areata",
            "Other forms of hair loss",
          ],
        },
      ],
    },
    {
      title: "Nail Care & Nail Disorders",
      text: [
        "Nail changes can sometimes indicate underlying infections, skin conditions or other health concerns. Our dermatology team provides evaluation and treatment of nail disorders.",
      ],
      groups: [
        {
          listTitle: "Conditions include:",
          list: [
            "Fungal nail infections",
            "Thickened and discoloured nails",
            "Brittle and splitting nails",
            "Ingrown toenails",
            "Nail psoriasis",
            "Nail changes associated with skin disorders",
            "Nail damage and abnormalities",
          ],
          textAfter: ["Treatment is selected according to the underlying cause and severity."],
        },
      ],
    },
    {
      title: "Aesthetic Dermatology & Skin Rejuvenation",
      text: [
        "Aesthetic dermatology focuses on improving skin quality, facial appearance and signs of ageing while maintaining natural-looking results.",
        "We offer personalised, non-surgical and minimally invasive aesthetic procedures.",
      ],
      groups: [
        {
          title: "Skin Rejuvenation & Glow Treatments",
          listTitle: "Available treatments:",
          list: [
            "HydraFacial",
            "OxyGeneo facial",
            "Carbon Crystal Glow Therapy",
            "Carbon laser facial",
            "Laser toning",
            "Chemical peels",
            "Microdermabrasion",
            "LED light therapy",
            "PRP skin rejuvenation",
          ],
        },
        {
          title: "Laser Hair Reduction",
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
        {
          title: "Skin Tightening & Facial Contouring",
          text: ["For concerns related to skin laxity, loss of firmness and facial contour."],
          listTitle: "Available treatments:",
          list: [
            "HIFU (High-Intensity Focused Ultrasound)",
            "MNRF skin tightening",
            "Selected radiofrequency procedures",
          ],
          textAfter: [
            "HIFU treatments may help improve the appearance of mild to moderate skin laxity in appropriately selected patients.",
          ],
        },
        {
          title: "Wrinkle Reduction",
          text: [
            "Botulinum toxin (Botox) treatments for selected expression lines and facial ageing concerns.",
            "Treatment is planned according to facial anatomy, muscle movement and individual expectations.",
          ],
        },
        {
          title: "Under-Eye Rejuvenation",
          text: [
            "The under-eye area may develop dark circles, fine lines, hollowness and tired-looking skin.",
          ],
          listTitle: "Available options, depending on the cause:",
          list: [
            "Medical skincare",
            "Selected chemical peels",
            "PRP",
            "PDRN skin rejuvenation",
            "Other suitable under-eye procedures",
          ],
        },
        {
          title: "PDRN Skin Rejuvenation",
          text: [
            "PDRN-based treatments are used in selected patients as part of skin rejuvenation protocols. Treatment suitability and expected benefits are discussed during consultation.",
          ],
        },
      ],
    },
    {
      title: "Advanced Laser Dermatology",
      text: [
        "We offer advanced laser-based procedures for selected skin and hair concerns using modern dermatological technology.",
      ],
      groups: [
        {
          title: "LightSheer Desire Diode Laser",
          list: ["Laser hair reduction", "Treatment of unwanted facial and body hair"],
        },
        {
          title: "TriBeam Premium Q-Switched Nd:YAG Laser",
          list: [
            "Laser toning",
            "Selected pigmentation concerns",
            "Carbon laser facial",
            "Selected pigment and tattoo-related indications, where appropriate",
          ],
        },
        {
          title: "Fractional CO₂ Laser",
          list: [
            "Acne scar improvement",
            "Skin resurfacing",
            "Selected scars and stretch marks",
            "Skin texture improvement",
            "Selected benign skin lesion procedures",
          ],
        },
      ],
      textAfter: [
        "Laser selection and treatment settings are customised according to skin type, concern and clinical assessment.",
      ],
    },
    {
      title: "Bridal Dermatology & Pre-Wedding Skin Care",
      text: [
        "Your Skin’s Best Preparation for Your Special Day.",
        "Every bride deserves a skin and hair plan that is personalised, realistic and thoughtfully timed. Our bridal dermatology programmes focus on improving skin health, managing existing concerns and preparing your skin for your special occasion.",
      ],
      groups: [
        {
          title: "Concerns we address",
          list: [
            "Acne and acne marks",
            "Pigmentation and tanning",
            "Dull and dehydrated skin",
            "Uneven skin tone",
            "Under-eye concerns",
            "Unwanted facial hair",
            "Hair fall and hair quality",
          ],
        },
        {
          title: "Available treatments",
          list: [
            "HydraFacial",
            "OxyGeneo facial",
            "Laser toning",
            "Carbon laser facial",
            "Chemical peels",
            "Medical skincare plans",
            "Laser hair reduction",
            "PRP and GFC hair treatments",
            "Wellness & glow drips",
            "Selected skin rejuvenation procedures",
          ],
        },
        {
          title: "Personalised Bridal Packages",
          text: [
            "We recommend planning treatments well in advance of the wedding, allowing sufficient time for assessment, treatment and recovery where necessary.",
            "The treatment plan is customised rather than using a one-size-fits-all package.",
          ],
        },
      ],
    },
    {
      title: "Our Advanced Treatments & Technology",
      text: ["Explore the procedures available at our dermatology and aesthetic centre."],
      groups: [
        {
          list: [
            "Laser Hair Reduction – LightSheer Desire",
            "Q-Switched Nd:YAG Laser – TriBeam Premium",
            "Fractional CO₂ Laser",
            "Microneedling Radiofrequency (MNRF)",
            "HIFU Skin Tightening",
            "HydraFacial",
            "OxyGeneo Facial",
            "Carbon Crystal Glow Therapy",
            "Carbon Laser Facial",
            "Chemical Peels",
            "PRP Therapy",
            "GFC Therapy",
            "PDRN Skin Rejuvenation",
            "Botox",
            "Microdermabrasion",
            "LED Light Therapy",
            "Dutasteride-based Hair Therapy",
            "Glutathione-based therapies, where medically appropriate",
          ],
          textAfter: [
            "All procedures are offered following clinical assessment, with treatment recommendations based on individual needs and suitability.",
          ],
        },
      ],
    },
  ],
  doctor: {
    name: "Dr. Shreya Agrawal",
    credentials: "MD Dermatologist | Fellowship in Lasers & Aesthetics",
    text: [
      "With over 11 years of experience in dermatology, Dr. Shreya Agrawal focuses on comprehensive skin, hair and nail care, along with advanced laser and aesthetic dermatology.",
      "Her approach combines medical dermatology, evidence-based treatments and modern aesthetic technology to provide personalised care.",
      "From managing everyday skin concerns to advanced procedures for acne scars, pigmentation, hair loss and skin rejuvenation, the focus remains on safe, appropriate and individualised treatment.",
    ],
  },
  whyChoose: [
    "Comprehensive skin, hair and nail care",
    "Medical dermatology and aesthetic treatments under one roof",
    "Advanced laser and aesthetic technology",
    "Personalised treatment plans",
    "Doctor-led clinical assessment",
    "Evidence-based treatment approaches",
    "Focus on natural-looking aesthetic outcomes",
    "Integrated healthcare support within a multispeciality hospital",
  ],
  faqs: [
    {
      q: "Do I need a consultation before getting a skin or laser treatment?",
      a: "Yes. A dermatologist consultation helps identify your skin concern, assess suitability and recommend the appropriate treatment.",
    },
    {
      q: "Are laser treatments suitable for all skin types?",
      a: "Different lasers and settings are selected according to skin type, hair characteristics and the condition being treated. An individual assessment is important.",
    },
    {
      q: "How many sessions are required for laser hair reduction?",
      a: "The number of sessions varies depending on the treatment area, hair growth cycle, hormonal factors and individual response.",
    },
    {
      q: "Can acne scars be treated completely?",
      a: "Different types of acne scars respond differently. Combination treatments can help improve their appearance, although complete removal cannot always be guaranteed.",
    },
    {
      q: "When should I start bridal skin treatments?",
      a: "Ideally, start your dermatology consultation 3–6 months before your wedding so that treatments can be planned appropriately.",
    },
    {
      q: "Are aesthetic procedures suitable for everyone?",
      a: "No. Suitability depends on your medical history, skin condition, expectations and clinical assessment.",
    },
  ],
  cta: {
    title: "Healthy Skin Starts With the Right Care.",
    text: [
      "Whether you are dealing with acne, pigmentation, hair fall, scars or signs of ageing, our dermatology team is here to help you explore the right treatment options.",
      "Book an appointment with Dr. Shreya Agrawal at Medimax Hospital.",
    ],
    footnote: "Skin | Hair | Nails | Laser | Aesthetic Dermatology",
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
    info: DERMATOLOGY_INFO,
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
