import { Link } from "@tanstack/react-router";
import { ShoppingBag, Phone, Mail } from "lucide-react";
import { BUSINESS, useCart } from "@/lib/store";

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/products", label: "المنتجات" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "اتصل بنا" },
] as const;

export function SiteHeader() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <span>{BUSINESS.nameAr} — سجل تجاري: {BUSINESS.crNumber}</span>
          <span className="flex gap-4">
            <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-1" dir="ltr"><Phone className="size-3" />{BUSINESS.phone}</a>
            <a href={`mailto:${BUSINESS.email}`} className="hidden items-center gap-1 sm:flex"><Mail className="size-3" />{BUSINESS.email}</a>
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img src="/logo.png" alt={`شعار ${BUSINESS.nameAr}`} width={48} height={48} className="size-12 shrink-0" />
          <span className="min-w-0">
            <span className="block truncate text-lg font-bold">{BUSINESS.storeName}</span>
            <span className="block truncate text-xs text-muted-foreground">{BUSINESS.nameAr}</span>
          </span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-medium hover:text-accent-foreground" activeProps={{ className: "text-gold" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/cart" aria-label="سلة التسوق" className="relative rounded-full border p-2.5">
          <ShoppingBag className="size-5" />
          {count > 0 && (
            <span className="absolute -top-1 -left-1 grid size-5 place-items-center rounded-full bg-gold text-[11px] font-bold text-primary">{count}</span>
          )}
        </Link>
      </div>
      <nav className="flex justify-center gap-5 border-t px-4 py-2 text-sm md:hidden">
        {nav.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
      </nav>
    </header>
  );
}
