import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import products from "@/data/products.json";

export const BUSINESS = {
  nameAr: "مؤسسة اصداف جاد الخير التجارية",
  nameEn: "Asdaf Jad Alkhayr Commercial Establishment",
  storeName: "أصداف للحقائب",
  crNumber: "7036960248",
  crIssueDate: "11/10/2023",
  email: "asdafjad@gmail.com",
  phone: "0558904378",
  phoneIntl: "+966558904378",
  address: {
    short: "GGBUB2195",
    building: "2195",
    secondary: "6950",
    postal: "82789",
    cityAr: "الماطرية الشرقية",
    cityEn: "Almatraa Alsharqia",
    countryAr: "المملكة العربية السعودية",
  },
  vatRate: 0.15,
};

export const fullAddressAr = `مبنى ${BUSINESS.address.building}، الرقم الفرعي ${BUSINESS.address.secondary}، ${BUSINESS.address.cityAr} ${BUSINESS.address.postal}، ${BUSINESS.address.countryAr} — العنوان المختصر ${BUSINESS.address.short}`;

export type Product = (typeof products)[number];
export const PRODUCTS: Product[] = products;
export const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));
export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const formatSAR = (n: number) =>
  `${Math.round(n).toLocaleString("ar-SA", { minimumFractionDigits: 0, maximumFractionDigits: 0 })} ر.س`;

export const SHIPPING_FEE = 30;
export const FREE_SHIPPING_MIN = 300;

export function calcTotals(subtotal: number) {
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const vat = total - total / (1 + BUSINESS.vatRate);
  return { subtotal, shipping, total, vat };
}

type Line = { id: string; qty: number };
type Cart = {
  lines: Line[];
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};
const CartCtx = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("cart");
      if (raw) setLines(JSON.parse(raw) as Line[]);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("cart", JSON.stringify(lines));
  }, [lines, ready]);
  const sanitizeQty = (qty: number) => Math.max(1, Math.trunc(Number.isFinite(qty) ? qty : 1));
  const add = (id: string, qty = 1) => {
    const q = sanitizeQty(qty);
    setLines((l) =>
      l.some((x) => x.id === id)
        ? l.map((x) => (x.id === id ? { ...x, qty: x.qty + q } : x))
        : [...l, { id, qty: q }],
    );
  };
  const setQty = (id: string, qty: number) =>
    setLines((l) => l.map((x) => (x.id === id ? { ...x, qty: sanitizeQty(qty) } : x)));
  const remove = (id: string) => setLines((l) => l.filter((x) => x.id !== id));
  const clear = () => setLines([]);
  const count = lines.reduce((s, x) => s + x.qty, 0);
  const subtotal = lines.reduce((s, x) => s + (getProduct(x.id)?.price ?? 0) * x.qty, 0);
  return (
    <CartCtx.Provider value={{ lines, add, setQty, remove, clear, count, subtotal }}>{children}</CartCtx.Provider>
  );
}
export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside provider");
  return c;
}
