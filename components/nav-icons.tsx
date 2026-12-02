import type { navigation } from "../app/site";

type NavTarget = (typeof navigation)[number][0];

const paths: Record<NavTarget, string> = {
  "#home": "M3 10 12 3l9 7M5 9v11h5v-6h4v6h5V9",
  "#tentang": "M12 11v5m0-8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
  "#produk": "m12 3 9 5v8l-9 5-9-5V8l9-5ZM3 8l9 5 9-5m-9 5v8m-4.5-15.5 9 5",
  "#pemesanan": "M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3M9 4a1 1 0 0 1 1-1h4a1 1 0 1 1 0 2h-4a1 1 0 0 1-1-1Zm0 9 2 2 4-4",
  "#kontak": "M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.5-.7L4 21l1.7-5A9 9 0 0 1 5 12.5 8.5 8.5 0 0 1 13.5 4H14a8 8 0 0 1 7 7v.5ZM9 12h6",
};

export function NavIcon({ target }: { target: NavTarget }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[target]} />
    </svg>
  );
}
