import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { BUSINESS, calcTotals, formatSAR, fullAddressAr, getProduct, useCart } from "@/lib/store";
import { Summary } from "./cart";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "إتمام الطلب | أصداف للحقائب" }, { name: "description", content: "أدخل بيانات الشحن وراجع فاتورتك." }, { property: "og:title", content: "إتمام الطلب | أصداف للحقائب" }, { property: "og:description", content: "أدخل بيانات الشحن وراجع فاتورتك." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Checkout,
});

type Order = { no: string; date: string; name: string; phone: string; city: string; address: string; items: { title: string; qty: number; price: number }[]; subtotal: number };

function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const [order, setOrder] = useState<Order | null>(null);
  const [agree, setAgree] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setOrder({
      no: `AJ-${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleDateString("en-GB"),
      name: String(f.get("name")), phone: String(f.get("phone")), city: String(f.get("city")), address: String(f.get("address")),
      items: lines.map((l) => { const p = getProduct(l.id)!; return { title: p.title, qty: l.qty, price: p.price }; }),
      subtotal,
    });
    clear();
  };

  if (order) return <Invoice o={order} />;
  if (lines.length === 0)
    return <main className="p-20 text-center"><p>لا توجد منتجات في السلة.</p><Link to="/products" className="underline">تصفح المنتجات</Link></main>;

  const field = "w-full rounded-lg border bg-background px-3 py-2.5";
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1fr_360px]">
      <form onSubmit={submit} className="space-y-4">
        <h1 className="text-3xl font-bold">إتمام الطلب</h1>
        <h2 className="font-bold">بيانات الشحن</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1 text-sm">الاسم الكامل<input required name="name" className={field} /></label>
          <label className="space-y-1 text-sm">رقم الجوال<input required name="phone" type="tel" pattern="05[0-9]{8}" placeholder="05XXXXXXXX" dir="ltr" className={field} /></label>
          <label className="space-y-1 text-sm">البريد الإلكتروني<input required name="email" type="email" dir="ltr" className={field} /></label>
          <label className="space-y-1 text-sm">المدينة<input required name="city" className={field} /></label>
        </div>
        <label className="block space-y-1 text-sm">العنوان (الحي، الشارع، العنوان الوطني المختصر)<textarea required name="address" rows={3} className={field} /></label>
        <h2 className="pt-2 font-bold">طريقة الدفع</h2>
        <div className="rounded-lg border bg-card p-4 text-sm">
          <p className="font-semibold">الدفع الإلكتروني الآمن</p>
          <p className="mt-1 text-muted-foreground">مدى • فيزا • ماستركارد • Apple Pay — تتم معالجة الدفع عبر بوابة دفع مرخصة ومشفرة، ولا نحتفظ ببيانات بطاقتك.</p>
        </div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} required className="mt-1" />
          <span>أوافق على <Link to="/terms" className="underline">شروط الخدمة</Link> و<Link to="/refund-policy" className="underline">سياسة الاسترداد والإلغاء</Link> و<Link to="/privacy-policy" className="underline">سياسة الخصوصية</Link>.</span>
        </label>
        <button disabled={!agree} className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-50">تأكيد الطلب والدفع {formatSAR(calcTotals(subtotal).total)}</button>
      </form>
      <aside className="h-fit rounded-xl border bg-card p-5">
        <h2 className="mb-4 font-bold">ملخص الطلب</h2>
        <ul className="mb-4 space-y-2 text-sm">
          {lines.map((l) => { const p = getProduct(l.id); return p && <li key={l.id} className="flex justify-between gap-2"><span className="truncate">{p.title} × {l.qty}</span><span className="shrink-0">{formatSAR(p.price * l.qty)}</span></li>; })}
        </ul>
        <Summary subtotal={subtotal} />
      </aside>
    </main>
  );
}

function Invoice({ o }: { o: Order }) {
  const t = calcTotals(o.subtotal);
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-xl border bg-card p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="الشعار" width={52} height={52} className="size-13" />
            <div>
              <p className="font-bold">{BUSINESS.nameAr}</p>
              <p className="text-xs text-muted-foreground">سجل تجاري: {BUSINESS.crNumber}</p>
              <p className="text-xs text-muted-foreground">{fullAddressAr}</p>
              <p className="text-xs text-muted-foreground" dir="ltr">{BUSINESS.phone} • {BUSINESS.email}</p>
            </div>
          </div>
          <div className="text-sm">
            <p className="text-xl font-bold">فاتورة ضريبية مبسطة</p>
            <p>رقم الطلب: {o.no}</p>
            <p>التاريخ: {o.date}</p>
          </div>
        </div>
        <p className="mt-5 text-sm">العميل: {o.name} — {o.phone}<br />الشحن إلى: {o.city}، {o.address}</p>
        <table className="mt-5 w-full text-sm">
          <thead><tr className="border-b text-muted-foreground"><th className="py-2 text-start">المنتج</th><th>الكمية</th><th className="text-end">المبلغ</th></tr></thead>
          <tbody>{o.items.map((i, n) => <tr key={n} className="border-b"><td className="py-2">{i.title}</td><td className="text-center">{i.qty}</td><td className="text-end">{formatSAR(i.price * i.qty)}</td></tr>)}</tbody>
        </table>
        <div className="mt-5 ms-auto max-w-xs"><Summary subtotal={t.subtotal} /></div>
        <p className="mt-6 rounded-lg bg-accent p-3 text-sm">تم استلام طلبك بنجاح. سيتم التواصل معك لتأكيد الشحن، وستصلك رسالة برقم التتبع.</p>
        <button onClick={() => window.print()} className="mt-4 rounded-lg border px-4 py-2 text-sm">طباعة الفاتورة</button>
      </div>
    </main>
  );
}
