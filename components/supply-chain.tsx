import { Boxes, Factory, Store, Truck, Warehouse } from "lucide-react";
import { ChickenIcon } from "./chicken-icon";
import { SectionHeading } from "./ui";

const destinations = [
  { name: "Pasar Tradisional", Icon: Store },
  { name: "Rumah Potong Ayam", Icon: Warehouse },
  { name: "Industri Pengolahan", Icon: Factory },
  { name: "Distributor & Pedagang Besar", Icon: Truck },
];

function Connector({ kind = "down" }: { kind?: "down" | "rail" | "mobile-rail" | "mobile-trunk" }) {
  return (
    <div className={`chain-line chain-line-${kind}`} aria-hidden="true">
      <span />
    </div>
  );
}

export function SupplyChain() {
  return (
    <section id="rantai-pasokan" className="section-space supply-section" aria-labelledby="rantai-pasokan-title">
      <div className="container-shell">
        <SectionHeading id="rantai-pasokan-title" label="Rantai pasokan" title="Dari pemasok ke pelanggan bisnis." />
        <ol className="chain-diagram" data-reveal role="list" aria-label="Alur distribusi RDW">
          <li data-reveal>
            <div className="chain-node"><ChickenIcon /> Pemasok Ayam</div>
            <Connector />
          </li>
          <li data-reveal>
            <div className="chain-node chain-node-rdw"><Boxes size={22} aria-hidden="true" /> RDW — Pemasok &amp; Distributor</div>
            <Connector />
          </li>
          <li className="chain-branches">
            <Connector kind="rail" />
            <Connector kind="mobile-trunk" />
            <Connector kind="mobile-rail" />
            <ul className="chain-destinations" role="list">
              {destinations.map(({ name, Icon }) => (
                <li key={name} data-reveal>
                  <Connector />
                  <span className="chain-node">
                    <Icon size={22} aria-hidden="true" focusable="false" />
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </section>
  );
}
