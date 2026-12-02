import { businessDetails } from "../app/operational-data";
import { site } from "../app/site";
import { ActionLink, SectionHeading } from "./ui";

const steps = [
  ["Hubungi kami", "Sampaikan jenis ayam, jumlah, dan lokasi kirim."],
  ["Terima penawaran", "Harga dan jadwal kami konfirmasi."],
  ["Pengiriman", "Ayam dikirim sesuai jadwal yang disepakati."],
] as const;

export function OrderSection() {
  const { deliveryArea, minimumOrder } = businessDetails;

  return (
    <section id="pemesanan" className="section-space bg-mist" aria-labelledby="pemesanan-title">
      <div className="container-shell">
        <SectionHeading id="pemesanan-title" label="Pemesanan" title="Cara Pemesanan" />
        <ol className="grid gap-5 min-[761px]:grid-cols-3" role="list">
          {steps.map(([title, description], index) => (
            <li className="tile service-card" data-reveal key={title}>
              <p className="category">Langkah {index + 1}</p>
              <h3><span className="headline-motion">{title}</span></h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        {(deliveryArea || minimumOrder) && (
          <dl className="mt-5">
            {deliveryArea && <div><dt>Area pengiriman</dt><dd>{deliveryArea}</dd></div>}
            {minimumOrder && <div><dt>Minimal order</dt><dd>{minimumOrder}</dd></div>}
          </dl>
        )}
        <div className="mt-6">
          <ActionLink href={site.whatsapp} external>Chat WhatsApp untuk pesan</ActionLink>
        </div>
      </div>
    </section>
  );
}
