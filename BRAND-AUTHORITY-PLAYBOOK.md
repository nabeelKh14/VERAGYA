# Veragya — Brand Authority Playbook (off-page GEO)

Brand Authority is the one GEO pillar that **cannot** be fabricated with on-site
code. It requires real, third-party, verifiable presence. This doc is the
action checklist + submission-ready drafts. Owner verification (real accounts,
real citations) is required before these go live.

Current state (2026-07-07): Wikipedia ❌ not found, Wikidata ❌ not found,
zero sameAs profiles verified. This is why Brand Authority scored 0/100.

---

## 1. Verify the on-site anchors first (done in code)
- [x] `sameAs` array populated in `lib/site-config.ts` + `lib/metadata.ts`
      (Instagram, LinkedIn, YouTube, Twitter placeholders — replace with REAL urls)
- [x] Founder `Person` schema with name + credential (Ragini, Master's Fashion & Textile)
- [x] Organization + LocalBusiness schema on homepage
ACTION: replace every `https://…/veragya` placeholder in `lib/site-config.ts`
with the actual profile URL before deploy, or sameAs is meaningless.

## 2. Create & verify the social profiles (HIGH priority)
These are the `sameAs` targets search engines actually trust.
- [ ] Instagram: post portfolio, behind-the-scenes CLO 3D, founder face
- [ ] LinkedIn: company page + founder profile; founder credentials listed
- [ ] YouTube: @veragya — publish process videos (they double as E-E-A-T proof)
- [ ] Twitter/X: thread the 60% sampling-cost story with proof points
- [ ] Pinterest: lookbook boards (fashion discovery)
Once live, paste the real URLs into `lib/site-config.ts` so sameAs resolves.

## 3. Wikidata item (MEDIUM — highest ROI for structured brand signals)
Draft Q-item claims (submit via wikidata.org after notability is established):
- label: Veragya
- description: CLO 3D fashion design studio
- instance of: business / fashion design studio
- country: India
- founded: 2024
- founder: Ragini
- official website: https://veragya.com
- social: Instagram/LinkedIn/YouTube (once real)
Requirement: needs a citable, independent reference (a press feature or
business directory). Do NOT create until you have one real citation.

## 4. Wikipedia (LOW until notability exists)
Not eligible yet — Wikipedia requires independent, reliable coverage.
Path: earn one press mention / reputable directory listing first, then draft:
- Subject: Veragya (fashion design studio)
- Sources needed: ≥2 independent (e.g., a fashion-tech article, a business registry)
DO NOT submit a stub with only self-published sources; it will be speedily deleted.

## 5. Google Business Profile (HIGH if there is a client-facing location)
- [ ] Create GBP for the studio address (New Delhi)
- [ ] Category: "Fashion design studio" / "Graphic designer"
- [ ] Add services, the 60% stat, photos of real work
- Feeds LocalBusiness schema + maps presence.

## 6. Reddit / communities (MEDIUM, trust signal)
- [ ] Founder answers real questions in r/fashiondesign, r/CLO3D, r/Entrepreneur
- [ ] Share genuine process, not promo — earns organic citations
Organic mentions are the strongest brand-authority signal Google/AIs use.

## 7. Earn independent citations (the real unlock)
Brand Authority climbs only when OTHER sites mention Veragya:
- Fashion-tech newsletters, design awards, client case-study co-publishing.
- Each verified citation lifts sameAs trust + Wikipedia notability.

---

## Reality check
On-site work can max Technical / Schema / Citability / Content / Platform.
Brand Authority is capped by off-page reality. Until ≥3 verified sameAs
profiles + one independent citation exist, expect Brand Authority to stay
low. That is correct behavior, not a bug to "fix" with code.
