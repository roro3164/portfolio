import type { Metadata } from "next";

/**
 * Infos de partage du portfolio (LinkedIn, messageries) : nom, titre et image propres au portfolio,
 * pour ne pas reprendre ceux du site client Romain DesignCode.
 */
export function partagePortfolio(chemin: string, titre: string, description: string, image = "/og/portfolio-v2.jpg"): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: chemin,
      siteName: "Romain Mornet",
      title: titre,
      description,
      images: [{ url: image, width: 1200, height: 627, alt: titre }],
    },
    twitter: { card: "summary_large_image", title: titre, description, images: [image] },
  };
}
