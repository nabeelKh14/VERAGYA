import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — Veragya",
  description:
    "The terms governing use of the Veragya website and CLO 3D fashion design services.",
  alternates: { canonical: "https://veragya.com/terms" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "1. Acceptance of Terms",
    p: "By accessing veragya.com or commissioning design work from Veragya, you agree to these terms. If you do not agree, please do not use the site or services.",
  },
  {
    h: "2. Services",
    p: "Veragya provides CLO 3D fashion design, pattern development, tech packs, rendering, styling, and related creative services as described on the site. Deliverables, pricing, and timelines are confirmed per project.",
  },
  {
    h: "3. Intellectual Property",
    p: "Upon full payment, final deliverables are licensed to you for the agreed use. Veragya retains rights to its underlying methods, templates, and pre-existing materials. You confirm you have the right to provide any reference material you submit.",
  },
  {
    h: "4. Payment",
    p: "Fees are as quoted. Work typically begins after confirmation and any deposit agreed. Late or failed payments may pause delivery until resolved.",
  },
  {
    h: "5. Revisions & Approval",
    p: "Revisions are handled per the agreed scope. Client approval of samples or renders confirms acceptance of fit and design as presented; further changes may be billed as new work.",
  },
  {
    h: "6. Limitation of Liability",
    p: "Veragya is not liable for indirect or consequential losses. Total liability is limited to the fees paid for the relevant engagement. Manufacturing outcomes depend on the client's chosen factory.",
  },
  {
    h: "7. Changes & Contact",
    p: "We may update these terms; continued use constitutes acceptance. Questions can be sent via the contact page.",
  },
];

export default function TermsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background">
      <section className="mx-auto max-w-3xl px-5 py-24 sm:py-32">
        <h1 className="text-4xl font-bold md:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-muted-foreground">
          Last updated: 2026. These terms govern your use of Veragya and its
          services.
        </p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-xl font-semibold">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.p}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 text-sm text-muted-foreground">
          Back to <Link href="/" className="underline">home</Link> or{" "}
          <Link href="/#contact" className="underline">contact us</Link>.
        </p>
      </section>
    </main>
  );
}
