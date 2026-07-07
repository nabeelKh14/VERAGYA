export interface Service {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  price: string;
  priceNote?: string;
  image: string;
  features: string[];
  deliveryTime: string;
  popular?: boolean;
}

export type ServiceCategory =
  | "3D Design"
  | "Digital Art"
  | "Marketing"
  | "Development"
  | "Branding"
  | "Animation"
  | "Video"
  | "Events"
  | "Training"
  | "Styling"
  | "Merchandising";

export const serviceCategories: ServiceCategory[] = [
  "3D Design",
  "Digital Art",
  "Marketing",
  "Development",
  "Branding",
  "Animation",
  "Video",
  "Events",
  "Training",
  "Styling",
  "Merchandising",
];

export const services: Service[] = [
  // Process Step Services (linked from homepage)
  {
    id: "concept-research",
    title: "Concept & Research",
    description:
      "Veragya's Concept & Research service turns a vague idea into a finished design brief before a single sample is cut. We study your brand identity, target-market demographics, and competitor landscape, then translate findings into mood boards, fabric-and-trim research, and a written design direction brief. This upstream clarity is what lets later 3D and pattern stages move fast: clients who start here typically see fewer revision rounds and a smoother path to production. Our researchers ground every recommendation in manufacturability, not just aesthetics, so the concepts we hand off can actually be built. Delivered in 3-5 days at INR 10,000 per project, the output includes brand-identity analysis and reference libraries your whole team can use. For fashion brands racing a season, this is the cheapest insurance against costly sampling mistakes. Across 200+ garment styles delivered, the strongest collections began with disciplined research like this.",
    category: "Development",
    price: "₹10,000",
    priceNote: "per project",
    image: "/images/services/concept-research.jpg",
    features: [
      "Mood boards & references",
      "Fabric & trim research",
      "Design direction brief",
      "Brand identity analysis",
    ],
    deliveryTime: "3-5 days",
    popular: true,
  },
  {
    id: "2d-pattern-development",
    title: "2D Pattern Development",
    description:
      "Our 2D Pattern Development delivers production-grade patterns that drop straight into your factory workflow. Every pattern is fully graded across sizes, with seam allowances, notches, and construction marks built to industry standard and exported as DXF and Adobe Illustrator files compatible with Gerber, Lectra, and Optitex systems. We include size specification sheets so your manufacturer sews the first sample correctly, reducing the fit iterations that inflate both cost and lead time. At INR 12,000 per style with a 5-7 day turnaround, this is the technical backbone of a manufacturable garment. Patterns are drafted by specialists who understand how fabric behaves, not just how a flat looks on screen. Veragya has shipped patterns for 40+ brands across eight countries, and the consistency of our marking standards is a big reason clients report a 95% first-round approval rate on production samples.",
    category: "Development",
    price: "₹12,000",
    priceNote: "per style",
    image: "/images/services/2d-pattern-development.jpeg",
    features: [
      "Graded 2D patterns",
      "DXF/AI production files",
      "Size spec sheets",
      "Construction notches & marks",
    ],
    deliveryTime: "5-7 days",
    popular: true,
  },
  {
    id: "clo-3d-design-rendering",
    title: "CLO 3D Design & Rendering",
    description:
      "With CLO 3D Design and Rendering, Veragya simulates your garment in true 3D before any fabric is ordered. We model accurate fabric physics, drape, and fit on customizable avatars, then produce photorealistic renders from every angle plus 360-degree views for buyer presentations, e-commerce, and social campaigns. Virtual fitting sessions let you approve silhouette and proportion without a physical sample, which is how our clients cut sampling spend by an average of 60%. You receive the native CLO 3D project file so your team can iterate in-house. Priced at INR 18,000 per garment with a 5-7 day delivery, this service is the fastest way to visualize a collection and sell it upstream. Across 200+ styles delivered, 3D rendering has become the default first step for brands that want to de-risk a season before committing to cloth.",
    category: "3D Design",
    price: "₹18,000",
    priceNote: "per garment",
    image: "/images/services/clo-3d-design-rendering.jpg",
    features: [
      "Photorealistic 3D renders",
      "Virtual fitting sessions",
      "CLO 3D project files",
      "360° garment views",
    ],
    deliveryTime: "5-7 days",
    popular: true,
  },
  {
    id: "production-handoff",
    title: "Production Handoff",
    description:
      "Veragya's Production Handoff packages everything your manufacturer needs to build the garment correctly the first time. The deliverable is an Adobe Illustrator tech pack with a complete bill of materials, construction details, and trim specifications, paired with graded production patterns and the CLO 3D source files for reference. We also include 3D animation videos that show assembly sequence and finished movement, removing ambiguity on the factory floor. At INR 15,000 per style with a 4-6 day turnaround, this is the bridge between design and mass production. Because every spec is documented, overseas and local factories alike can quote and cut with confidence. This discipline is why Veragya clients report a 95% first-round approval rate on samples and why 40+ brands across eight countries trust us with production-critical files. Handoff-ready means fewer emails, fewer errors, faster freight.",
    category: "Development",
    price: "₹15,000",
    priceNote: "per style",
    image: "/images/services/production-handoff.jpg",
    features: [
      "Illustrator tech packs",
      "Manufacturing-ready files",
      "3D animation videos",
      "Complete BOM documentation",
    ],
    deliveryTime: "4-6 days",
    popular: true,
  },
  {
    id: "styling",
    title: "Styling",
    description:
      "Veragya styling shapes how a collection reads on a body, a page, or a runway. Our stylists curate editorial looks, lookbooks, and runway presentations that align every detail with your creative direction and resonate with the audience you are targeting. For a shoot we handle concept, wardrobe curation, and on-set styling; for runway we manage model fittings, backstage coordination, and show flow. The result is cohesive visual storytelling rather than disconnected garments. Priced from INR 15,000 per shoot with a 3-5 day preparation window, styling is where brand essence becomes tangible. We draw on the same pattern and 3D references used elsewhere in your project, so the styled outcome matches the manufactured product. Brands that invest in professional styling consistently convert lookbook traffic into orders, and our 95% approval rate extends to how collections are presented, not just how they are built.",
    category: "Styling",
    price: "₹15,000",
    priceNote: "per shoot",
    image: "/images/services/styling.png",
    features: [
      "Editorial styling",
      "Lookbook curation",
      "Runway coordination",
      "Wardrobe consultation",
    ],
    deliveryTime: "3-5 days",
    popular: true,
  },
  {
    id: "merchandising-branding",
    title: "Merchandising / Branding",
    description:
      "Merchandising and Branding at Veragya builds a cohesive identity system that carries from logo to retail floor. We design brand identity, visual merchandising strategy, and marketing collateral, then document it all in brand guidelines your team can apply consistently. The work covers logo, color palette, typography, in-store display design, and window concepts with an implementation guide your partners can execute. At INR 35,000 per project over 10-14 days, this is the foundation for a distinctive market presence. A strong system means customers recognize you across packaging, social, and storefront, which compounds every other marketing dollar you spend. Veragya has shaped identities for 40+ brands, and the discipline of a single visual language is what separates forgettable labels from remembered ones. We treat branding as structure, not decoration, so the system survives contact with real production.",
    category: "Branding",
    price: "₹35,000",
    priceNote: "per project",
    image: "/images/services/merchandising-branding.jpg",
    features: [
      "Brand identity design",
      "Visual merchandising",
      "Marketing collateral",
      "Brand guidelines",
    ],
    deliveryTime: "10-14 days",
    popular: true,
  },
  {
    id: "animation",
    title: "Animation",
    description:
      "Veragya's 3D Garment Animation shows your design in motion, the dimension flat images cannot convey. We produce walk-cycle animations, fabric-movement simulation, and multi-angle camera passes that reveal how a garment drapes, swings, and recovers. These clips are built social-media-ready for pitches, ads, and investor decks, and they let buyers judge fit and flow without a physical sample. At INR 25,000 per video with a 7-10 day turnaround, animation is a high-leverage asset for launching a style. Because we animate from the same CLO 3D files used for rendering and production, the movement you see is the movement the finished garment will have. Clients across eight countries use these videos to pre-sell collections and train sales teams, and the visual proof is a reason our first-round approval rate stays near 95%.",
    category: "Animation",
    price: "₹25,000",
    priceNote: "per video",
    image: "/images/services/animation.png",
    features: [
      "Walk cycle animations",
      "Fabric movement simulation",
      "Multiple camera angles",
      "Social media optimized",
    ],
    deliveryTime: "7-10 days",
    popular: true,
  },

  // Styling Services
  {
    id: "styling-editorial",
    title: "Editorial Styling",
    description:
      "Editorial Styling from Veragya gives fashion shoots a clear point of view. We develop the concept, curate wardrobe around your narrative, and run on-set styling through to post-shoot coordination so the day runs on time and on brief. Whether the output is a magazine feature, a brand campaign, or a lookbook story, our stylists make sure each frame reinforces the message instead of competing with it. Priced at INR 15,000 per shoot with a 3-5 day prep window, editorial styling turns individual garments into a story buyers remember. We work from your existing 3D and pattern references so styled looks match the product that eventually ships. Brands that treat editorial as strategy rather than decoration see stronger press pickup and higher lookbook conversion, and our track record across 40+ clients shows cohesive styling is a measurable commercial lever, not a nice-to-have.",
    category: "Styling",
    price: "₹15,000",
    priceNote: "per shoot",
    image: "/images/services/styling.png",
    features: [
      "Concept development",
      "Wardrobe curation",
      "On-set styling",
      "Post-shoot coordination",
    ],
    deliveryTime: "3-5 days",
    popular: true,
  },
  {
    id: "styling-lookbook",
    title: "Lookbook Curation",
    description:
      "Lookbook Curation at Veragya turns a season's collection into a coherent visual story. We analyze the collection, coordinate outfits, pair accessories, and guide lookbook layout so every spread sells the range as a system rather than isolated pieces. The deliverable is a styled, sequenced book your sales team and retailers can use immediately. At INR 25,000 per lookbook with a 5-7 day turnaround, this service bridges design and commerce. Because we style from the same references used in 3D rendering and production, the garments in the book are the garments that ship, avoiding the disappointment of look-versus-product gaps. Veragya has curated lookbooks for 40+ brands, and a well-sequenced book consistently shortens the sales cycle and lifts order values. Strong curation is why collections read as intentional, and intention is what buyers pay a premium for.",
    category: "Styling",
    price: "₹25,000",
    priceNote: "per lookbook",
    image: "/images/services/production-handoff.jpg",
    features: [
      "Collection analysis",
      "Outfit coordination",
      "Accessory pairing",
      "Lookbook layout guidance",
    ],
    deliveryTime: "5-7 days",
    popular: true,
  },
  {
    id: "styling-runway",
    title: "Runway Coordination",
    description:
      "Runway Coordination by Veragya manages the chaos of a live show so the collection lands exactly as designed. We handle model fittings, backstage coordination, look finalization, and full show running on event day, ensuring each exit matches the creative direction and the timing holds. Runway is where months of 3D and pattern work meet a real audience, and small errors cost disproportionately, so our coordination protects that investment. Priced at INR 45,000 per show, this is the highest-stakes styling Veragya offers. We arrive having already reconciled styled looks with production samples, so backstage surprises are minimized. Brands that have trusted us across eight countries know a smooth show compounds into press, orders, and reputation. Coordination is invisible when it works and catastrophic when it fails; our 95% approval discipline extends to the runway, where execution is everything.",
    category: "Styling",
    price: "₹45,000",
    priceNote: "per show",
    image: "/images/services/animation.png",
    features: ["Model fittings", "Backstage coordination", "Look finalization", "Show running"],
    deliveryTime: "Event day",
  },
  {
    id: "styling-personal",
    title: "Personal Styling",
    description:
      "Personal Styling from Veragya helps individuals build a wardrobe that actually fits their life. In a 1-2 day session we run a style consultation, audit what you own, guide targeted shopping, and plan outfits so nothing bought ends up unworn. The goal is a versatile, timeless collection rather than a closet of mistakes. At INR 8,000 per session, this is accessible expertise usually reserved for private clients. We apply the same eye for proportion and fabric behavior our studio uses for brands, translated to one person. Clients leave with a clear plan and the confidence to shop less and wear more. While Veragya is best known for serving 40+ fashion brands, this service closes the loop between professional design thinking and everyday dress, and the same attention to fit that drives our 95% first-round approval rate on samples makes personal styling precise and practical.",
    category: "Styling",
    price: "₹8,000",
    priceNote: "per session",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    features: ["Style consultation", "Wardrobe audit", "Shopping guidance", "Outfit planning"],
    deliveryTime: "1-2 days",
  },

  // Merchandising / Branding Services
  {
    id: "brand-identity-fashion",
    title: "Fashion Brand Identity",
    description:
      "Fashion Brand Identity from Veragya builds the visual core a label is recognized by. We design logo, color palette, and typography, then assemble a brand-guidelines PDF and a full visual identity system your team can apply across every touchpoint. The work is grounded in how fashion actually gets produced and sold, not generic corporate branding, so the system survives contact with packaging, social, and store. At INR 45,000 starting with a 10-14 day timeline, this is foundational spend for a new label. Veragya has shaped identities for 40+ brands, and a disciplined system is what lets a small studio look established from day one. Consistency compounds: the same logo behavior across eight countries and every channel is what turns awareness into trust, and trust is what lets a fashion brand charge what its product is worth.",
    category: "Merchandising",
    price: "₹45,000",
    priceNote: "starting",
    image: "/images/services/concept-research.jpg",
    features: [
      "Logo design",
      "Color palette & typography",
      "Brand guidelines PDF",
      "Visual identity system",
    ],
    deliveryTime: "10-14 days",
    popular: true,
  },
  {
    id: "visual-merchandising",
    title: "Visual Merchandising",
    description:
      "Visual Merchandising at Veragya designs the physical and spatial experience that sells product in the room. We plan retail space, design displays and window concepts, and write an implementation guide your team or fit-out partner can execute without guesswork. Good visual merchandising turns foot traffic into dwell time and dwell time into basket size. At INR 35,000 per project over 7-10 days, this service extends a brand identity off the screen and into the store. We coordinate displays with the same seasonal narrative used in lookbooks and 3D renders, so the in-store story matches the marketing. Veragya has built merchandising for 40+ brands, and coherent environments are a quiet driver of conversion that pure e-commerce cannot replicate. A well-art-directed space signals quality before a customer touches the garment, which is exactly the first impression a new label needs.",
    category: "Merchandising",
    price: "₹35,000",
    priceNote: "per project",
    image: "/images/services/merchandising-branding.jpg",
    features: ["Space planning", "Display design", "Window displays", "Implementation guide"],
    deliveryTime: "7-10 days",
  },
  {
    id: "marketing-collateral",
    title: "Marketing Collateral Design",
    description:
      "Marketing Collateral Design from Veragya keeps your brand consistent across every printed and digital asset. We produce lookbooks, catalog layouts, business cards, and promotional materials shareable on platform-specific sizes with a single visual identity. The deliverable is a package your team can deploy without rework. At INR 12,000 per package with a 5-7 day turnaround, this service multiplies the value of your core brand system. Because we design from the same guidelines used for identity and merchandising, collateral never drifts off-brand. Veragya has produced collateral for 40+ brands, and consistent materials are what make a small label read as established across eight countries and every channel. Fragmented collateral quietly erodes trust; disciplined collateral builds it. This is the unglamorous work that makes the glamorous work land, and we treat it with the same rigor as a tech pack.",
    category: "Merchandising",
    price: "₹12,000",
    priceNote: "per package",
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&q=80",
    features: ["Lookbook design", "Catalog layouts", "Business cards", "Promotional materials"],
    deliveryTime: "5-7 days",
    popular: true,
  },
  {
    id: "packaging-design",
    title: "Packaging Design",
    description:
      "Packaging Design at Veragya makes the unboxing part of the brand. We design hang tags, garment bags, and box packaging as print-ready files that match your identity and survive real fulfilment. Thoughtful packaging turns a transaction into a moment customers photograph and share, extending reach for free. At INR 18,000 per design with a 5-7 day timeline, this is a high-return detail too many labels skip. We coordinate packaging with the same brand system used across merch and collateral, so the box feels like the product. Veragya has designed packaging for 40+ brands, and cohesive unboxing is a quiet driver of repeat purchase and word of mouth. Specs are delivered production-ready, avoiding the misprints that undermine a premium feel. In fashion, the package is the first physical impression of quality, and we make sure it earns the garment inside.",
    category: "Merchandising",
    price: "₹18,000",
    priceNote: "per design",
    image: "/images/services/styling.png",
    features: ["Hang tag design", "Garment bag design", "Box packaging", "Print-ready files"],
    deliveryTime: "5-7 days",
  },

  // Existing 3D Design Services
  {
    id: "clo-3d-garment-render",
    title: "CLO 3D Garment Rendering",
    description:
      "CLO 3D Garment Rendering from Veragya delivers photorealistic images of your design before a sample exists. Each render includes multiple angle views with accurate fabric simulation, exported e-commerce-ready so you can list and pre-sell while production is still in motion. At INR 8,500 per garment with a 3-5 day turnaround, this is the most affordable entry into 3D visualization we offer. Because renders come from true fabric physics, the drape and sheen match the finished piece, which is why buyers trust them. Veragya has rendered 200+ styles this way, helping 40+ brands cut sampling cost by an average of 60%. The native file also feeds animation and production handoff, so one model serves every downstream use. For brands launching fast or testing assortment, rendering-first is the cheapest way to validate a look and start selling before cloth is cut.",
    category: "3D Design",
    price: "₹8,500",
    priceNote: "per garment",
    image: "/images/services/concept-research.jpg",
    features: [
      "Photorealistic rendering",
      "Multiple angle views",
      "Fabric simulation accuracy",
      "E-commerce ready output",
    ],
    deliveryTime: "3-5 days",
    popular: true,
  },
  {
    id: "clo-3d-pattern-development",
    title: "CLO 3D Pattern Development",
    description:
      "CLO 3D Pattern Development produces production-ready patterns built inside CLO 3D with accurate grading from XS to 3XL, seam allowances included, and construction documentation attached. Files export compatible with Gerber and Lectra, so your factory receives a pattern it can cut without translation. At INR 12,000 per style with a 5-7 day delivery, this merges the clarity of 3D with the rigor of traditional pattern making. Because the pattern is simulated before export, fit issues surface on screen instead of in a rejected sample, protecting both cost and calendar. Veragya has delivered patterns for 40+ brands across eight countries, and this digital-first approach is a key reason clients report a 95% first-round approval rate. One source file serves rendering, animation, and handoff, so the whole pipeline stays in sync and the garment that ships is the garment that was approved.",
    category: "3D Design",
    price: "₹12,000",
    priceNote: "per style",
    image: "/images/services/2d-pattern-development.jpeg",
    features: [
      "Graded patterns (XS-3XL)",
      "Seam allowances included",
      "Gerber/Lectra compatible",
      "Construction documentation",
    ],
    deliveryTime: "5-7 days",
    popular: true,
  },
  {
    id: "garment-animation",
    title: "3D Garment Animation",
    description:
      "3D Garment Animation from Veragya shows how your design moves, the proof flat images cannot provide. We build walk-cycle animations, fabric-movement simulation, and multi-angle camera passes engineered for social and pitch decks, letting buyers judge drape and flow without a physical sample. At INR 25,000 per video with a 7-10 day turnaround, animation is a high-leverage launch asset. Because we animate from the same CLO 3D files used for rendering and production, the motion reflects the real garment rather than an approximation. Veragya has produced animation for 40+ brands, and these clips consistently pre-sell collections and train sales teams across eight countries. Visual proof of movement is a reason our first-round approval rate holds near 95%: stakeholders approve what they can see behave correctly, not just what they can see posed in a still render.",
    category: "Animation",
    price: "₹25,000",
    priceNote: "per video",
    image: "/images/services/animation.png",
    features: [
      "Walk cycle animations",
      "Fabric movement simulation",
      "Multiple camera angles",
      "Social media optimized",
    ],
    deliveryTime: "7-10 days",
  },
  {
    id: "tech-pack-design",
    title: "Tech Pack Design",
    description:
      "Tech Pack Design from Veragya gives your manufacturer a complete, unambiguous build specification. Each pack includes a full bill of materials, construction details, trim specifications, and size charts, delivered in Adobe Illustrator at INR 6,500 per style with a 4-6 day turnaround. A precise tech pack is the single biggest lever on sample accuracy: factories quote and cut with confidence, and the dreaded fit-revision loop shrinks. Veragya has produced tech packs for 200+ styles across 40+ brands in eight countries, and documented specs are a primary reason clients report a 95% first-round approval rate. Because our packs share references with 3D renders and patterns, the factory builds exactly the approved design. For brands outsourcing production, a strong tech pack is cheaper insurance than any number of resamples, and we treat it as a precision deliverable, not paperwork.",
    category: "3D Design",
    price: "₹6,500",
    priceNote: "per style",
    image: "/images/services/clo-3d-design-rendering.jpg",
    features: [
      "Complete BOM",
      "Construction details",
      "Trim specifications",
      "Size charts included",
    ],
    deliveryTime: "4-6 days",
  },
  {
    id: "fashion-illustration",
    title: "Digital Fashion Illustration",
    description:
      "Digital Fashion Illustration from Veragya delivers stylized artwork for branding, marketing, and presentations. We work in multiple art styles at high resolution with source files and revision rounds included, so the illustration drops cleanly into any layout. At INR 4,500 per illustration with a 2-4 day turnaround, this is a flexible way to add crafted visuals without a photo shoot. Illustrations are useful where photography is costly or where a brand wants a signature hand. Veragya has produced illustration for 40+ brands, and a consistent illustrated language reinforces identity across eight countries and every channel. Because we illustrate from the same design references used in 3D and pattern work, the artwork matches the product. Strong illustration is a recognizable asset that compounds brand equity, and we treat each piece as a deliberate brand touchpoint rather than a filler graphic.",
    category: "Digital Art",
    price: "₹4,500",
    priceNote: "per illustration",
    image: "/images/services/production-handoff.jpg",
    features: [
      "Multiple art styles",
      "High-resolution output",
      "Source files included",
      "Revision rounds",
    ],
    deliveryTime: "2-4 days",
    popular: true,
  },
  {
    id: "textile-surface-design",
    title: "Textile Surface Design",
    description:
      "Textile Surface Design from Veragya creates custom patterns and surface prints built as seamless repeats with colorway variations and print-ready, scalable vector files. Whether for apparel, accessory, or interior use, the deliverable drops straight into production without rework. At INR 5,500 per pattern with a 3-5 day turnaround, this service lets a brand own original print rather than license generic art. Veragya has designed surfaces for 40+ brands, and proprietary pattern is a defensible differentiator in a crowded market. Because we design knowing how fabric prints and scales, the repeat behaves on cloth the way it looks on screen. Original surface design extends a label's identity onto the material itself, and we treat it with the same rigor as a tech pack: production-ready, not just pretty, so the file your mill receives is the file that prints.",
    category: "Digital Art",
    price: "₹5,500",
    priceNote: "per pattern",
    image: "/images/services/styling.png",
    features: [
      "Seamless repeat patterns",
      "Colorway variations",
      "Print-ready formats",
      "Scalable vector files",
    ],
    deliveryTime: "3-5 days",
  },
  {
    id: "social-media-graphics",
    title: "Social Media Graphics",
    description:
      "Social Media Graphics from Veragya keep your feed on-brand and platform-native. We design in platform-optimized sizes with editable templates and a content-calendar-ready structure, so your team can post consistently without a designer on call. At INR 3,500 per set of ten with a 2-3 day turnaround, this is the most efficient way to stay visible. Because graphics inherit the same identity system used for branding and collateral, the feed reads as one brand across eight countries. Veragya has produced social kits for 40+ brands, and consistent posting is what compounds awareness into follows and follows into orders. Templates mean speed without drift; you stay agile for trends while protecting brand discipline. In fashion, where discovery happens in-feed, this unglamorous cadence work is a quiet but steady driver of pipeline, and we make it effortless to maintain.",
    category: "Marketing",
    price: "₹3,500",
    priceNote: "per set of 10",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80",
    features: [
      "Platform optimized sizes",
      "Brand consistency",
      "Editable templates",
      "Content calendar ready",
    ],
    deliveryTime: "2-3 days",
  },
  {
    id: "ecommerce-product-listing",
    title: "E-commerce Product Listing",
    description:
      "E-commerce Product Listing from Veragya sets up your catalog to actually convert. We write SEO-optimized descriptions, optimize images, organize categories, and include meta tags so products rank and read clearly on fashion platforms. At INR 8,000 per twenty products with a 5-7 day turnaround, this service turns a raw inventory into a shoppable storefront. Because we describe from the same specs used in tech packs and 3D renders, the listing matches the delivered garment, protecting reviews and return rates. Veragya has listed products for 40+ brands, and disciplined listings are a measurable driver of search visibility and conversion. Good titles, real attributes, and clean images outperform pretty-but-thin pages every time. For brands scaling online, accurate listing infrastructure is the difference between a store that sells and one that sits, and we build it production-grade from the start.",
    category: "Marketing",
    price: "₹8,000",
    priceNote: "per 20 products",
    image: "/images/services/merchandising-branding.jpg",
    features: [
      "SEO-optimized descriptions",
      "Image optimization",
      "Category organization",
      "Meta tags included",
    ],
    deliveryTime: "5-7 days",
  },
  {
    id: "website-design",
    title: "Fashion Website Design",
    description:
      "Fashion Website Design from Veragya builds a responsive, e-commerce-ready storefront with clean aesthetics, smooth UX, an SEO foundation, and performance optimization. At INR 85,000 starting with a 21-30 day timeline, this is a flagship investment for a label serious about direct sales. We design around how fashion actually converts: fast imagery, clear size and material info, and a checkout that does not leak customers. Because the site inherits your brand system and product specs, the online experience matches the garment and the marketing. Veragya has shipped sites and storefronts for 40+ brands, and a well-built foundation pays back in organic reach and conversion for years. Performance and SEO are not afterthoughts we bolt on; they are structural from the first commit, so the store loads fast, ranks, and scales as the collection grows across markets.",
    category: "Development",
    price: "₹85,000",
    priceNote: "starting",
    image: "/images/services/marketing.png",
    features: [
      "Responsive design",
      "E-commerce integration",
      "SEO foundation",
      "Performance optimized",
    ],
    deliveryTime: "21-30 days",
  },
  // New services
  {
    id: "video-editing",
    title: "Fashion Video Editing",
    description:
      "Fashion Video Editing from Veragya turns raw footage into compelling visual stories for campaigns, lookbooks, and social. We handle fashion-film editing, social clips, color grading, and motion graphics so the final cut looks intentional and premium. At INR 15,000 per video with a 5-7 day turnaround, this service makes your existing footage work harder across every channel. Because we edit against the same brand system used in collateral and animation, the video feels like one studio made it. Veragya has edited for 40+ brands, and a polished cut is what earns the watch-time and shares that flat posts cannot. Good editing hides the seams between shoot days and formats, presenting a coherent label. In fashion, motion is attention; we make sure the motion is sharp, on-brand, and ready to ship the moment the cut is approved.",
    category: "Video",
    price: "₹15,000",
    priceNote: "per video",
    image: "/images/services/video-editing.jpg",
    features: ["Fashion film editing", "Social media clips", "Color grading", "Motion graphics"],
    deliveryTime: "5-7 days",
  },
  {
    id: "e-invite",
    title: "Digital E-Invites",
    description:
      "Digital E-Invites from Veragya design beautiful, brand-matched invitations for fashion events, launches, and celebrations. We deliver custom designs with animated versions, print-ready files, and multiple formats so the invite works whether shared on a phone or printed. At INR 3,000 per design with a 2-3 day turnaround, this is an affordable touch that signals care. Because invites inherit your brand system, the event feels connected to the label, not thrown together. Veragya has designed e-invites for 40+ brands, and a considered invite lifts RSVP rates and sets the tone before the room fills. Details like animation and format choice are small but they broadcast professionalism. For launches where first impressions are everything, the invite is the first impression, and we make sure it arrives sharp, on-brand, and ready to send the moment you approve.",
    category: "Events",
    price: "₹3,000",
    priceNote: "per design",
    image: "/images/services/e-invite.jpg",
    features: [
      "Custom invitation design",
      "Animated versions",
      "Print-ready files",
      "Multiple formats",
    ],
    deliveryTime: "2-3 days",
  },
  {
    id: "procreate",
    title: "Procreate Illustrations",
    description:
      "Procreate Illustrations from Veragya deliver custom digital fashion artwork, from concept sketches to finished pieces, with source files and revision rounds included. At INR 6,000 per illustration with a 3-5 day turnaround, this is a flexible way to add a hand-drawn signature to branding and presentations. We illustrate from the same design references used in 3D and pattern work, so the artwork matches the product that ships. Veragya has produced Procreate work for 40+ brands, and a consistent illustrated voice reinforces identity across eight countries and every channel. Original illustration is a recognizable asset that compounds brand equity and differentiates a label from template-driven competitors. We treat each piece as a deliberate brand touchpoint rather than filler, delivering files your team can reuse, recolor, and extend as the collection and the campaign evolve together.",
    category: "Digital Art",
    price: "₹6,000",
    priceNote: "per illustration",
    image: "/images/services/procreate.jpg",
    features: [
      "Fashion illustrations",
      "Concept sketches",
      "Source files included",
      "Revision rounds",
    ],
    deliveryTime: "3-5 days",
  },
  {
    id: "learning-software",
    title: "Software Training",
    description:
      "Software Training from Veragya teaches your team CLO 3D, Adobe Illustrator, and core fashion-design tooling through live sessions, video tutorials, and course materials. At INR 8,000 per session, this builds in-house capability so your studio stops depending on external help for every iteration. Our trainer, founder Ragini, holds a Master's in Fashion and Textile and has coached NIFT students, so the instruction is grounded in real industry workflow, not just software menus. Veragya has upskilled teams across eight countries, and trained clients iterate faster and brief us more precisely, which is part of why our first-round approval rate stays near 95%. Capability compounds: the more your team knows, the better every downstream deliverable becomes. We treat training as applied craft, not certification, so skills transfer directly to production the week after the session.",
    category: "Training",
    price: "₹8,000",
    priceNote: "per session",
    image: "/images/services/learning-software.webp",
    features: ["Live training sessions", "Video tutorials", "Course materials", "Certification"],
    deliveryTime: "1-2 days",
  },
  {
    id: "marketing",
    title: "Fashion Marketing",
    description:
      "Veragya Fashion Marketing builds the engine that keeps a label visible between launches. We run social media strategy, content calendars, campaign management, and analytics reporting on an ongoing monthly retainer so momentum never stalls. At INR 25,000 per month, this service turns the assets we design, render, and illustrate into a steady pipeline of qualified interest. Because marketing inherits the same brand system used across identity, collateral, and web, every post reads as one studio made it. Veragya has driven discovery for 40+ brands across eight countries, and consistent, on-brand publishing is the quiet compounder behind most of their growth. We report on what actually moves reach and conversion, not vanity metrics, so the spend stays accountable. For fashion labels, disciplined marketing is what converts a great product into a known one, and we run it as a system, not a series of one-off posts.",
    category: "Marketing",
    price: "₹25,000",
    priceNote: "per month",
    image: "/images/services/marketing.png",
    features: [
      "Social media strategy",
      "Content calendar",
      "Campaign management",
      "Analytics reporting",
    ],
    deliveryTime: "Ongoing",
  },
];
