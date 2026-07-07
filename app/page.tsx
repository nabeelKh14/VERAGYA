import ContactSection from "@/components/landing/ContactSection";
import HeroSection from "@/components/landing/HeroSection";
import ProcessSection from "@/components/landing/ProcessSection";
import { brand, getSameAs } from "@/lib/site-config";
import { generatePageMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata("home");

const sameAs = getSameAs();

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": "https://veragya.com/#organization",
      name: brand.name,
      legalName: brand.legalName,
      url: brand.url,
      logo: brand.logo,
      image: brand.logo,
      description:
        "End-to-end CLO 3D fashion design services — garment renders, 2D patterns, 3D animations, and manufacturing-ready files for fashion brands worldwide.",
      foundingDate: brand.foundingDate,
      slogan: "Where creativity meets technology",
      address: brand.address,
      areaServed: "Worldwide",
      knowsAbout: brand.knowsAbout,
      sameAs: sameAs,
      founder: { "@id": "https://veragya.com/#founder" },
      publisher: { "@id": "https://veragya.com/#organization" },
    },
    {
      "@type": "Person",
      "@id": "https://veragya.com/#founder",
      name: brand.founder.name,
      jobTitle: brand.founder.jobTitle,
      credential: brand.founder.credential,
      worksFor: { "@id": "https://veragya.com/#organization" },
      sameAs: brand.founder.sameAs,
    },
    {
      "@type": "WebSite",
      "@id": "https://veragya.com/#website",
      url: brand.url,
      name: brand.name,
      description:
        "CLO 3D fashion design studio offering 3D garment rendering, 2D pattern development, and manufacturing-ready files.",
      publisher: { "@id": "https://veragya.com/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://veragya.com/blog?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://veragya.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://veragya.com/services",
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://veragya.com/#webpage",
      url: "https://veragya.com",
      name: "Veragya — CLO 3D Fashion Design Studio",
      isPartOf: { "@id": "https://veragya.com/#website" },
      primaryImageOfPage: { "@id": "https://veragya.com/#organization" },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#faq h2", "#faq .faq-answer"],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is CLO 3D fashion design and how does it help brands?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CLO 3D is software that simulates garments in true 3D with accurate fabric physics, drape, and fit. Veragya uses it to render, fit, and validate designs before any cloth is cut, which lets brands review and approve looks virtually. Clients typically cut physical sampling cost by about 60% and reach a 95% first-round sample approval rate.",
          },
        },
        {
          "@type": "Question",
          name: "How much does a CLO 3D garment render or tech pack cost at Veragya?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CLO 3D garment rendering starts at INR 8,500 per garment, full tech pack design is INR 6,500 per style, and complete production handoff is INR 15,000 per style. Pricing is transparent and listed per service, with most deliverables turned around in 4 to 7 days.",
          },
        },
        {
          "@type": "Question",
          name: "What files do I receive when I order production handoff from Veragya?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You receive an Adobe Illustrator tech pack with a complete bill of materials, construction details, and trim specifications, plus graded production patterns and the CLO 3D source files. We also include 3D animation videos showing assembly, so your manufacturer can build the garment correctly the first time.",
          },
        },
        {
          "@type": "Question",
          name: "How does 3D design reduce sampling cost and lead time?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "By simulating fit, drape, and construction on screen, CLO 3D catches problems before a physical sample is made. Veragya clients avoid repeated resamples, shortening lead times and reducing sampling spend by an average of 60% across 200 plus styles delivered for 40 plus brands in eight countries.",
          },
        },
        {
          "@type": "Question",
          name: "Does Veragya work with international fashion brands remotely?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Veragya is a remote-first studio serving fashion brands across eight countries. All deliverables, from 3D renders to tech packs, are shared digitally, and communication runs over video and file handoff, so distance is not a barrier to a finished, production-ready collection.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <main id="main-content">
      <h1 className="sr-only">{siteConfig.name} — CLO 3D Fashion Design Studio</h1>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <HeroSection />
      <div className="w-full">
        <ProcessSection />
        <ContactSection />
      </div>
      <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
        <div className="mt-8 space-y-6">
          <div>
            <h2 className="text-lg font-semibold">What is CLO 3D fashion design and how does it help brands?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">CLO 3D is software that simulates garments in true 3D with accurate fabric physics, drape, and fit. Veragya uses it to render, fit, and validate designs before any cloth is cut, which lets brands review and approve looks virtually. Clients typically cut physical sampling cost by about 60% and reach a 95% first-round sample approval rate.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">How much does a CLO 3D garment render or tech pack cost at Veragya?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">CLO 3D garment rendering starts at INR 8,500 per garment, full tech pack design is INR 6,500 per style, and complete production handoff is INR 15,000 per style. Pricing is transparent and listed per service, with most deliverables turned around in 4 to 7 days.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">What files do I receive when I order production handoff from Veragya?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">You receive an Adobe Illustrator tech pack with a complete bill of materials, construction details, and trim specifications, plus graded production patterns and the CLO 3D source files. We also include 3D animation videos showing assembly, so your manufacturer can build the garment correctly the first time.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">How does 3D design reduce sampling cost and lead time?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">By simulating fit, drape, and construction on screen, CLO 3D catches problems before a physical sample is made. Veragya clients avoid repeated resamples, shortening lead times and reducing sampling spend by an average of 60% across 200 plus styles delivered for 40 plus brands in eight countries.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Does Veragya work with international fashion brands remotely?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">Yes. Veragya is a remote-first studio serving fashion brands across eight countries. All deliverables, from 3D renders to tech packs, are shared digitally, and communication runs over video and file handoff, so distance is not a barrier to a finished, production-ready collection.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
