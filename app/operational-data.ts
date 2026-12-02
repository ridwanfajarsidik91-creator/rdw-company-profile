export const businessDetails: {
  openingHours?: string;
  schemaOpeningHours?: string;
  deliveryArea?: string;
  minimumOrder?: string;
  responseHours?: string;
  servingSince?: number;
  capacity?: string;
  legalStatus?: string;
} = {
  openingHours: "24 jam",
  schemaOpeningHours: "Mo-Su 00:00-23:59",
  deliveryArea: "Pengiriman ke berbagai daerah di Indonesia, jadwal dan biaya sesuai kesepakatan",
  responseHours: "24 jam",
  servingSince: 2019,
  capacity: "Kapasitas besar, menyesuaikan kebutuhan mitra",
  // TODO: isi minimumOrder dan legalStatus setelah datanya tersedia.
};

export const productSpecifications = {
  ayamGebrus: {
    weightRange: "2,2 kg ke atas per ekor",
    packaging: "keranjang",
  },
  ayamHidup: {
    weightRange: "2,4 - 2,5 kg ke atas per ekor",
  },
};

// TODO: isi data angka operasional yang telah dikonfirmasi untuk publik.
export const verifiedMetrics: ReadonlyArray<{
  label: "Kapasitas pasokan" | "Jangkauan distribusi" | "Mitra bisnis";
  value: number;
  unit: string;
  context: string;
}> = [];

// TODO: isi data foto operasional asli. Ganti path ilustrasi produk dan pelanggan di site.ts.
export const operationPhotos: ReadonlyArray<{
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}> = [];
