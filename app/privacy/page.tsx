import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Veragya",
  description:
    "How Veragya collects, uses, and protects your information when you use our CLO 3D fashion design services and website.",
  alternates: { canonical: "https://veragya.com/privacy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "1. Information We Collect",
    p: "We collect information you provide directly — such as your name, email, and project details when you contact us or request a service — and limited technical data (such as device and usage logs) needed to operate the site. We do not sell your personal data.",
  },
  {
    h: "2. How We Use Information",
    p: "We use your information to deliver design services, respond to enquiries, process payments, and improve the website. Project files and communications are used solely to fulfill the work you have commissioned.",
  },
  {
    h: "3. Data Sharing",
    p: "We share data only with service providers necessary to operate the business (for example, payment processors and email delivery), or where required by law. We do not transfer your designs to third parties without your consent.",
  },
  {
    h: "4. Data Retention",
    p: "We retain project files and account information for as long as needed to provide services and meet legal obligations. You may request deletion of your personal data at any time via the contact form.",
  },
  {
    h: "5. Your Rights",
    p: "Depending on your jurisdiction, you may have the right to access, correct, or delete your personal data, and to object to certain processing. To exercise these rights, contact us through the form on this site.",
  },
  {
    h: "6. Cookies",
    p: "We use essential cookies to keep the site functional and, where enabled, analytics cookies to understand usage. You can control cookies through your browser settings.",
  },
  {
    h: "7. Contact",
    p: "Questions about this policy can be sent through our contact page. We aim to respond within a reasonable timeframe.",
  },
];

export default function PrivacyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background">
      <section className="mx-auto max-w-3xl px-5 py-24 sm:py-32">
        <h1 className="text-4xl font-bold md:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-muted-foreground">
          Last updated: 2026. This policy explains how Veragya handles your
          information.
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
