import type { Metadata } from "next";

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => ({
    alternates: {
      canonical: `https://veragya.com/services/${slug}`,
    },
  }));
}

export default function ServiceDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
