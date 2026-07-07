// Central brand facts for structured data + GEO. Fill the placeholder URLs before launch.
export const brand = {
  name: "Veragya",
  legalName: "Veragya",
  url: "https://veragya.com",
  logo: "https://veragya.com/logo.png",
  foundingDate: "2024",
  founder: {
    name: "Ragini",
    jobTitle: "Founder & Creative Director",
    credential: "Master's in Fashion and Textile Design",
    // sameAs intentionally empty until the real profile exists; replace with real URLs.
    sameAs: [] as string[],
  },
  // Owner-verified social profiles. REPLACE placeholders with real URLs before deploying.
  socials: {
    instagram: "https://instagram.com/veragya",
    linkedin: "https://www.linkedin.com/company/veragya",
    youtube: "https://www.youtube.com/@veragya",
    twitter: "https://twitter.com/veragya",
    pinterest: "https://www.pinterest.com/veragya",
    facebook: "https://www.facebook.com/veragya",
  },
  address: {
    "@type": "PostalAddress" as const,
    addressCountry: "IN",
    addressLocality: "New Delhi",
  },
  // Proof points used across schema + content.
  stats: {
    stylesDelivered: 200,
    brandsServed: 40,
    samplingCostReductionPct: 60,
    countriesServed: 8,
    firstRoundApprovalPct: 95,
  },
  knowsAbout: [
    "CLO 3D Design",
    "Fashion Design",
    "3D Garment Rendering",
    "Pattern Making",
    "Manufacturing-Ready Files",
    "Tech Pack Design",
    "Fashion Illustration",
  ],
  // Compose the sameAs array from verified socials. Add Wikipedia/Wikidata URLs here once created.
  sameAs: [] as string[],
};

// Build the sameAs list from configured socials (excludes empty entries).
export function getSameAs(): string[] {
  const list = Object.values(brand.socials).filter(Boolean);
  return list;
}
