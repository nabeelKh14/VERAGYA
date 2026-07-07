import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Fashion Design Services — Veragya",
  description:
    "Explore Veragya's CLO 3D fashion design services: garment rendering, 2D pattern development, tech packs, styling, branding, and animation. Transparent pricing and fast turnaround.",
  keywords: [
    "CLO 3D services",
    "fashion design services",
    "3D garment rendering",
    "pattern development",
    "brand identity design",
    "tech pack design",
    "fashion marketing",
  ],
  alternates: { canonical: "https://veragya.com/services" },
  robots: { index: true, follow: true },
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background">
      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <h1 className="text-4xl font-bold md:text-5xl">Fashion Design Services</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Veragya delivers end-to-end CLO 3D fashion design — from concept
          research and 2D patterns to photorealistic renders, manufacturing-ready
          tech packs, styling, and animation. Every service is priced
          transparently with clear deliverables.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.id}`}
              className="group rounded-xl border border-border bg-card p-6 transition hover:border-foreground/40"
            >
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                {s.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="font-medium">{s.price}</span>
                <span className="text-muted-foreground">{s.deliveryTime}</span>
              </div>
              <span className="mt-3 inline-block text-sm underline underline-offset-4 opacity-0 transition group-hover:opacity-100">
                View service →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
