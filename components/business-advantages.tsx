import { ClipboardList, Handshake, MessagesSquare, PackageCheck, Truck } from "lucide-react";
import { businessDetails } from "../app/operational-data";
import { SectionHeading } from "./ui";

const advantages = [
  { title: "Pasokan terjadwal", description: "Kebutuhan jenis, jumlah, dan jadwal dibahas di awal.", icon: ClipboardList },
  { title: "Spesifikasi jelas", description: "Ukuran dan kondisi ayam disepakati sebelum pengiriman.", icon: PackageCheck },
  { title: "Pengiriman sesuai jadwal", description: "Tujuan dan waktu kirim direncanakan bersama.", icon: Truck },
  { title: "Kemitraan jangka panjang", description: "Terbuka untuk langganan rutin.", icon: Handshake },
  ...(businessDetails.responseHours ? [{
    title: "Respon cepat via WhatsApp",
    description: `Tim kami siap dihubungi ${businessDetails.responseHours} via WhatsApp.`,
    icon: MessagesSquare,
  }] : []),
];

export function BusinessAdvantages() {
  return (
    <section id="keunggulan" className="section-space" aria-labelledby="keunggulan-title">
      <div className="container-shell advantages-layout">
        <SectionHeading id="keunggulan-title" label="Keunggulan RDW" title="Pasokan yang direncanakan bersama." />
        <ul className="advantages-list" role="list">
          {advantages.map(({ title, description, icon: Icon }) => (
            <li key={title} data-reveal>
              <div className="icon-box"><Icon size={21} strokeWidth={1.65} aria-hidden="true" /></div>
              <div>
                <h3><span className="headline-motion">{title}</span></h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
