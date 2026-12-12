import type { Metadata } from "next";

export const siteOrigin = new URL("https://sahilregonda.com");

export function portfolioMetadata(
  { path, title, description, image }: { path: string; title: string; description: string; image: string },
): Metadata {
  const share = {
    url: `/social/${image}.jpg`,
    width: 1200,
    height: 630,
    alt: image === "home" ? "Sahil Regonda’s portfolio and the SensorLake recording viewer" : `${title} share card`,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Sahil Regonda",
      url: path,
      title,
      description,
      images: [share],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [share],
    },
  };
}
