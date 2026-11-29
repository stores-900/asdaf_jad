import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { calcTotals, formatSAR, getProduct, useCart, FREE_SHIPPING_MIN } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "سلة التسوق | أصداف للحقائب" }, { name: "description", content: "راجع منتجاتك قبل إتمام الطلب." }, { property: "og:title", content: "سلة التسوق | أصداف للحقائب" }, { property: "og:description", content: "راجع منتجاتك قبل إتمام الطلب." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: CartPage,
});

export function Summary({ subtotal }: { subtotal: number }) {
  const t = calcTotals(subtotal);
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between"><dt>المجموع الفرعي</dt><dd>{formatSAR(t.subtotal)}</dd></div>
      <div className="flex justify-between"><dt>الشحن</dt><dd>{t.shipping === 0 ? "مجاني" : formatSAR(t.shipping)}</dd></div>
      <div className="flex justify-between border-t pt-2 text-base font-bold"><dt>الإجمالي</dt><dd>{formatSAR(t.total)}</dd></div>
      <div className="flex justify-between text-xs text-muted-foreground"><dt>يشمل ضريبة القيمة المضافة (15%)</dt><dd>{formatSAR(t.vat)}</dd></div>
      {t.shipping > 0 && <p className="text-xs text-accent-foreground">شحن مجاني للطلبات من {formatSAR(FREE_SHIPPING_MIN)}</p>}
    </dl>
  );
}

function CartPage() {
  const { lines, setQty, remove, subtotal } = useCart();
  if (lines.length === 0)
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">سلة التسوق فارغة</h1>
        <Link to="/products" className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 text-primary-foreground">تصفح المنتجات</Link>
      </main>
    );
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1fr_340px]">
      <div>
        <h1 className="text-3xl font-bold">سلة التسوق</h1>
        <ul className="mt-6 divide-y rounded-xl border bg-card">
          {lines.map((l) => {
            const p = getProduct(l.id);
            if (!p) return null;
            return (
              <li key={l.id} className="grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 p-4">
                <img src={p.image} alt="" width={72} height={72} className="size-18 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{p.title}</p>
                  <p className="text-sm text-muted-foreground">{formatSAR(p.price)}</p>
                  <input type="number" min={1} step={1} value={l.qty} aria-label="الكمية" onChange={(e) => setQty(l.id, Number(e.target.value))} className="mt-2 w-20 rounded border px-2 py-1" />
                </div>
                <button aria-label="حذف" onClick={() => remove(l.id)}><Trash2 className="size-5 text-destructive" /></button>
              </li>
            );
          })}
        </ul>
      </div>
      <aside className="h-fit rounded-xl border bg-card p-5">
        <h2 className="mb-4 font-bold">ملخص الطلب</h2>
        <Summary subtotal={subtotal} />
        <Link to="/checkout" className="mt-5 block rounded-lg bg-primary py-3 text-center font-semibold text-primary-foreground">إتمام الطلب</Link>
      </aside>
    </main>
  );
}
