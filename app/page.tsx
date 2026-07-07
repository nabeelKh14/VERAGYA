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
            text: "CLO 3D is apparel software that simulates garments in true 3D with accurate fabric physics, drape, and fit on customizable avatars, so a design can be reviewed, fitted, and validated before any cloth is cut. Veragya uses it to build photorealistic renders, run virtual fittings, and catch construction problems on screen instead of in a physical sample. For brands this means fewer resamples, faster approvals, and a smaller environmental footprint: our clients typically cut physical sampling cost by about 60% and reach a 95% first-round sample approval rate. Because the file is digital, buyers, manufacturers, and marketers can all review the same garment from any location, which keeps a collection coherent from first brief to shipped product. This end-to-end visibility is why agencies and direct-to-consumer labels brief us on entire seasons rather than one-off pieces.",
          },
        },
        {
          "@type": "Question",
          name: "How much does a CLO 3D garment render or tech pack cost at Veragya?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Veragya prices each deliverable transparently and per service. CLO 3D garment rendering starts at INR 8,500 per garment, full tech pack design is INR 6,500 per style, and complete production handoff — which bundles the tech pack, graded patterns, and CLO 3D source files — is INR 15,000 per style. There are no hidden revision fees within the agreed scope, and multi-style collections receive volume pricing. Most single deliverables are turned around in 4 to 7 business days, while a full collection handoff is scheduled after a short kickoff call to map scope, fabric references, and target factories. Every quote lists exactly what files you receive, so the cost of a project is clear before any work begins. For ongoing partners we also offer a monthly retainer that locks turnaround and priority queue access during peak launch windows.",
          },
        },
        {
          "@type": "Question",
          name: "What files do I receive when I order production handoff from Veragya?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "With production handoff you receive a complete, manufacturer-ready package: an Adobe Illustrator tech pack with a full bill of materials, construction details, and trim specifications; graded production patterns exported in Gerber-, Lectra-, and Optitex-compatible formats; and the original CLO 3D project files for reference and future edits. We also deliver 3D animation videos that show how the garment is assembled and how the fabric moves, so your factory can build it correctly the first time. Everything is organized in a single shareable folder with a written specification sheet, meaning your sampling partner gets unambiguous instructions and you avoid the back-and-forth that causes delayed or rejected production runs. A short walkthrough video accompanies every handoff so your team can see exactly how each seam and panel was constructed.",
          },
        },
        {
          "@type": "Question",
          name: "How does 3D design reduce sampling cost and lead time?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Physical sampling is slow and expensive because every fit change means printing patterns, cutting fabric, and sewing a new prototype. CLO 3D moves that loop onto the screen: fit, drape, and construction are simulated and adjusted digitally, so problems are caught before a single physical sample is made. Veragya clients therefore avoid repeated resamples and the shipping and labour they cost. Across more than 200 styles delivered for over 40 brands in eight countries, our average client reduces sampling spend by about 60% and shortens the path from concept to approved sample. The time saved is compounding — a digital garment can be reviewed and signed off in days, not weeks, keeping launch calendars intact. That reliability is what lets smaller brands compete on speed with much larger houses without holding physical inventory.",
          },
        },
        {
          "@type": "Question",
          name: "Does Veragya work with international fashion brands remotely?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Veragya is a remote-first studio that serves fashion brands across eight countries, with delivery handled entirely through digital files and video calls. You share your brief, reference images, and target factory specifications; we return CLO 3D renders, tech packs, and graded patterns through a shared folder, and we run fittings and reviews over video so distance is never a barrier to a finished, production-ready collection. Communication runs on the tools your team already uses, turnaround is measured in business days, and all intellectual property stays with you under a clear agreement. Whether you are a solo founder or an established label, the workflow is the same: clear scope, transparent pricing, and files your manufacturer can act on immediately. We onboard new clients with a scoping call and a shared workspace, so nothing about the engagement is opaque.",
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
      {/* Guide promo section — drives internal links + homepage citability */}
      <section className="mx-auto max-w-5xl px-5 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Deep Dive Guide</p>
        <h2 className="mt-3 text-3xl font-bold text-neutral-900 sm:text-4xl">
          How CLO 3D Fashion Design Works
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-neutral-600">
          A complete walkthrough of the CLO 3D workflow — from your initial design brief through
          pattern drafting, virtual fitting, photorealistic rendering, and the final production tech
          pack. We cover pricing per deliverable (garment renders from INR 8,500), typical turnaround
          of 4 to 7 business days per style, the sampling cost reductions our clients achieve
          averaging 60 percent across more than 200 styles delivered for over 40 brands, the file
          formats your manufacturer receives (Gerber, Lectra, and Optitex pattern files plus an
          Illustrator tech pack), and how to start your first 3D garment project with no upfront
          software investment and no technical expertise required on your side. Whether you are an
          independent designer launching your first collection or an established label looking to
          compress your seasonal calendar, this guide explains exactly how CLO 3D transforms a
          creative concept into graded, production-ready patterns with a clear and repeatable
          pipeline that reduces both sampling waste and time-to-market.
        </p>
        <a
          href="/guides/how-clo-3d-fashion-design-works"
          className="group mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800"
        >
          Read the Guide
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      </section>
      <ContactSection />
      </div>
      <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
        <div className="mt-8 space-y-6">
          <div>
            <h2 className="text-lg font-semibold">What is CLO 3D fashion design and how does it help brands?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">CLO 3D is apparel software that simulates garments in true 3D with accurate fabric physics, drape, and fit on customizable avatars, so a design can be reviewed, fitted, and validated before any cloth is cut. Veragya uses it to build photorealistic renders, run virtual fittings, and catch construction problems on screen instead of in a physical sample. For brands this means fewer resamples, faster approvals, and a smaller environmental footprint: our clients typically cut physical sampling cost by about 60% and reach a 95% first-round sample approval rate. Because the file is digital, buyers, manufacturers, and marketers can all review the same garment from any location, which keeps a collection coherent from first brief to shipped product. This end-to-end visibility is why agencies and direct-to-consumer labels brief us on entire seasons rather than one-off pieces.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">How much does a CLO 3D garment render or tech pack cost at Veragya?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">Veragya prices each deliverable transparently and per service. CLO 3D garment rendering starts at INR 8,500 per garment, full tech pack design is INR 6,500 per style, and complete production handoff — which bundles the tech pack, graded patterns, and CLO 3D source files — is INR 15,000 per style. There are no hidden revision fees within the agreed scope, and multi-style collections receive volume pricing. Most single deliverables are turned around in 4 to 7 business days, while a full collection handoff is scheduled after a short kickoff call to map scope, fabric references, and target factories. Every quote lists exactly what files you receive, so the cost of a project is clear before any work begins. For ongoing partners we also offer a monthly retainer that locks turnaround and priority queue access during peak launch windows. A short walkthrough video accompanies every handoff so your team can see exactly how each seam and panel was constructed.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">What files do I receive when I order production handoff from Veragya?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">With production handoff you receive a complete, manufacturer-ready package: an Adobe Illustrator tech pack with a full bill of materials, construction details, and trim specifications; graded production patterns exported in Gerber-, Lectra-, and Optitex-compatible formats; and the original CLO 3D project files for reference and future edits. We also deliver 3D animation videos that show how the garment is assembled and how the fabric moves, so your factory can build it correctly the first time. Everything is organized in a single shareable folder with a written specification sheet, meaning your sampling partner gets unambiguous instructions and you avoid the back-and-forth that causes delayed or rejected production runs. That reliability is what lets smaller brands compete on speed with much larger houses without holding physical inventory.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">How does 3D design reduce sampling cost and lead time?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">Physical sampling is slow and expensive because every fit change means printing patterns, cutting fabric, and sewing a new prototype. CLO 3D moves that loop onto the screen: fit, drape, and construction are simulated and adjusted digitally, so problems are caught before a single physical sample is made. Veragya clients therefore avoid repeated resamples and the shipping and labour they cost. Across more than 200 styles delivered for over 40 brands in eight countries, our average client reduces sampling spend by about 60% and shortens the path from concept to approved sample. The time saved is compounding — a digital garment can be reviewed and signed off in days, not weeks, keeping launch calendars intact. We onboard new clients with a scoping call and a shared workspace, so nothing about the engagement is opaque.</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Does Veragya work with international fashion brands remotely?</h2>
            <p className="faq-answer mt-2 text-muted-foreground">Yes. Veragya is a remote-first studio that serves fashion brands across eight countries, with delivery handled entirely through digital files and video calls. You share your brief, reference images, and target factory specifications; we return CLO 3D renders, tech packs, and graded patterns through a shared folder, and we run fittings and reviews over video so distance is never a barrier to a finished, production-ready collection. Communication runs on the tools your team already uses, turnaround is measured in business days, and all intellectual property stays with you under a clear agreement. Whether you are a solo founder or an established label, the workflow is the same: clear scope, transparent pricing, and files your manufacturer can act on immediately.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
