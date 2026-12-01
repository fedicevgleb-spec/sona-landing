// biome-ignore-all lint/security/noDangerouslySetInnerHtml: static JSON-LD, angle brackets are escaped
import { siteDescription } from "@/src/shared/config/site";

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Sona",
  applicationCategory: "BusinessApplication",
  operatingSystem: "macOS",
  description: siteDescription,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export function SoftwareApplicationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(softwareApplicationJsonLd).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
