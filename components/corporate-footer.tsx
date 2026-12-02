import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { businessDetails } from "../app/operational-data";
import { navigation, site } from "../app/site";
import { ActionLink, SectionHeading } from "./ui";
import "./corporate-footer.css";

export function CorporateFooter() {
  const { address } = site;

  return (
    <footer id="kontak" className="corporate-footer" aria-labelledby="kontak-title">
      <div className="container-shell">
        <div className="footer-heading">
          <SectionHeading id="kontak-title" label="Kontak" title="Hubungi Kami" description="Sampaikan jenis ayam, volume, dan tujuan pengiriman. Tim kami akan membalas dengan penawaran." />
        </div>

        <div className="footer-columns">
          <div className="footer-brand" data-reveal>
            <div className="footer-logo">
              <Image src={site.logo} alt="Logo RDW" width={110} height={49} unoptimized />
            </div>
            <p className="footer-brand-label">Pemasok &amp; Distributor</p>
            <p>Mitra pengadaan dan distribusi ayam untuk kebutuhan perdagangan dan industri.</p>
            <p className="footer-location">Bandung Barat, Jawa Barat, Indonesia.</p>
          </div>

          <nav className="footer-navigation" aria-labelledby="footer-navigation-title" data-reveal>
            <h3 id="footer-navigation-title"><span className="headline-motion">Navigasi</span></h3>
            <ul role="list">
              {navigation.map(([href, label]) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact" data-reveal>
            <h3><span className="headline-motion">Informasi Kontak</span></h3>
            <address>
              <div className="footer-contact-line">
                <Phone size={18} strokeWidth={1.7} aria-hidden="true" />
                <div className="flex flex-wrap gap-x-3">
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  <a href={site.phoneHref} aria-label={`Telepon RDW ${site.phoneDisplay}`}>{site.phoneDisplay}</a>
                </div>
              </div>
              <div className="footer-contact-line">
                <MapPin size={18} strokeWidth={1.7} aria-hidden="true" />
                <p>
                  {address.streetAddress},<br />
                  {address.district}, {address.addressLocality},<br />
                  {address.addressRegion} {address.postalCode}, Indonesia
                </p>
              </div>
              <div className="footer-contact-line">
                <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </address>
            {businessDetails.openingHours && <p className="mt-3">Jam operasional: {businessDetails.openingHours}</p>}
            <ActionLink href={site.maps} external>Petunjuk Arah — Google Maps</ActionLink>
          </div>
        </div>

        <div className="footer-bottom" data-reveal>
          <p>© 2026 RDW — Pemasok &amp; Distributor.</p>
          <p>Hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
