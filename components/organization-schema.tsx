import { site } from "../app/site";
import { businessDetails } from "../app/operational-data";

export function OrganizationSchema() {
  const { address } = site;
  const organization = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}#organization`,
    name: "RDW",
    alternateName: site.name,
    url: site.url,
    logo: new URL(site.logo, site.url).href,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    areaServed: "Bandung Barat",
    openingHours: businessDetails.schemaOpeningHours,
    foundingDate: businessDetails.servingSince?.toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.streetAddress}, ${address.district}`,
      addressLocality: address.addressLocality,
      addressRegion: address.addressRegion,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
    />
  );
}
