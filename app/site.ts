import { productSpecifications } from "./operational-data";

const phone = "+6287797801293";

export const site = {
  domain: "www.rdw.company",
  url: "https://www.rdw.company/",
  name: "RDW — Supplier & Distributor",
  logo: "/images/logo-rdw.webp",
  // TODO: ganti dengan foto asli RDW (armada, keranjang ayam, lokasi).
  heroPhoto: "/images/hero-ayam-rdw.webp",
  title: "RDW | Supplier Ayam Hidup & Ayam Gebrus di Bandung Barat",
  description:
    "RDW memasok dan mendistribusikan ayam hidup serta ayam gebrus dari Bandung Barat untuk pasar tradisional, rumah potong ayam, dan industri pengolahan.",
  email: "info@rdw.company",
  phone,
  phoneDisplay: "0877 9780 1293",
  phoneHref: `tel:${phone}`,
  whatsapp: `https://wa.me/${phone.slice(1)}?text=Halo%20RDW%2C%20saya%20ingin%20minta%20penawaran%20ayam`,
  address: {
    streetAddress: "Jl. Cipeusing, RT.04/RW.04, Kertawangi",
    district: "Kec. Cisarua",
    addressLocality: "Kabupaten Bandung Barat",
    addressRegion: "Jawa Barat",
    postalCode: "40551",
    addressCountry: "ID",
  },
  maps: "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x2e68e22c57d946ab:0x2df6a5c71ba71985",
};

export const navigation = [
  ["#home", "Home"],
  ["#tentang", "Tentang"],
  ["#produk", "Produk"],
  ["#pemesanan", "Pemesanan"],
  ["#kontak", "Kontak"],
] as const;

type CatalogPhoto = {
  name: string;
  photo: string;
  alt: string;
  description: string;
  caption?: string;
};

// TODO: isi data path, alt, dan caption saat foto asli setiap produk tersedia.
export const products: ReadonlyArray<CatalogPhoto & {
  weightRange?: string;
  packaging?: string;
}> = [
  {
    name: "Ayam Gebrus",
    photo: "/images/ayam-gebrus.webp",
    alt: "Ayam potong utuh yang telah dibersihkan",
    description: "Ayam broiler yang sudah dipotong dan dibersihkan, siap dijual utuh atau diolah.",
    ...productSpecifications.ayamGebrus,
  },
  {
    name: "Ayam Hidup",
    photo: "/images/ayam-hidup.webp",
    alt: "Ayam broiler hidup berbulu putih di kandang",
    description: "Ayam broiler hidup untuk rumah potong ayam (RPA) dan pedagang.",
    ...productSpecifications.ayamHidup,
  },
];

// TODO: isi data path, alt, dan caption saat foto asli setiap kategori pelanggan tersedia.
export const customers: ReadonlyArray<CatalogPhoto & { category: string }> = [
  {
    name: "Pasar Tradisional",
    category: "Pasar Basah",
    photo: "/images/pasar.webp",
    alt: "Lapak ayam potong di pasar tradisional",
    description: "Pedagang ayam potong di pasar tradisional dan pasar basah.",
  },
  {
    name: "Rumah Potong Ayam (RPA)",
    category: "Rumah Potong",
    photo: "/images/rpa.webp",
    alt: "Peralatan baja tahan karat di rumah potong ayam",
    description: "Pasokan ayam hidup untuk kebutuhan pemotongan.",
  },
  {
    name: "Industri Pengolahan Ayam",
    category: "Pengolahan",
    photo: "/images/pengolahan.webp",
    alt: "Pekerja menyiapkan potongan ayam di meja produksi",
    description: "Bahan baku ayam gebrus untuk produksi potongan ayam, daging tanpa tulang, dan olahan ayam.",
  },
  {
    name: "Distributor & Pedagang Besar",
    category: "Grosir",
    photo: "/images/distributor.webp",
    alt: "Peti distribusi di dalam gudang penyimpanan",
    description: "Pasokan ayam untuk perdagangan dan jaringan distribusi.",
  },
];
