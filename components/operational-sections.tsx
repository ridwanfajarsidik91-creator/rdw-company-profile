import Image from "next/image";
import { businessDetails, operationPhotos, verifiedMetrics } from "../app/operational-data";
import { AnimatedCounter } from "./animated-counter";
import { SectionHeading } from "./ui";

export function CompanyProfile() {
  const details = [
    ["Melayani sejak", businessDetails.servingSince],
    ["Kapasitas", businessDetails.capacity],
    ["Legalitas", businessDetails.legalStatus],
  ];
  const availableDetails = details.filter(([, value]) => value);
  if (!availableDetails.length) return null;

  return (
    <section id="profil-singkat" className="section-space bg-mist" aria-labelledby="profil-title">
      <div className="container-shell">
        <SectionHeading id="profil-title" label="Tentang RDW" title="Profil Singkat" />
        <dl className="profile-grid">
          {availableDetails.map(([label, value]) => (
            <div className="tile metric-tile" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CompanyMetrics() {
  if (!verifiedMetrics.length) return null;

  return (
    <section id="rdw-dalam-angka" className="section-space bg-mist" aria-labelledby="rdw-dalam-angka-title">
      <div className="container-shell">
        <SectionHeading id="rdw-dalam-angka-title" label="Statistik perusahaan" title="RDW dalam angka." />
        <dl className="metrics-grid">
          {verifiedMetrics.map(({ label, value, unit, context }) => (
            <div className="tile metric-tile" key={label}>
              <dt>{label}</dt>
              <dd><AnimatedCounter value={value} /> {unit}</dd>
              <dd>{context}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CompanyOperations() {
  if (!operationPhotos.length) return null;

  return (
    <section id="operasional" className="section-space bg-mist" aria-labelledby="operasional-title">
      <div className="container-shell">
        <SectionHeading id="operasional-title" label="Operasional RDW" title="Dokumentasi kegiatan RDW." />
        <div className="operations-grid">
          {operationPhotos.map(({ src, width, height, alt, caption }, index) => (
            <figure className="photo operations-photo" data-reveal key={src}>
              <Image src={src} width={width} height={height} alt={alt}
                sizes={index === 0
                  ? "(max-width: 1333px) 90vw, 1200px"
                  : "(max-width: 760px) 90vw, (max-width: 1333px) 45vw, 590px"} />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
