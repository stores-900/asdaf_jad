import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Minus, Plus, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { formatSAR, getProduct, useCart } from "@/lib/store";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const p = getProduct(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | أصداف للحقائب` },
          { name: "description", content: loaderData.description.slice(0, 155) },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.description.slice(0, 155) },
          { property: "og:type", content: "product" },
          { property: "og:image", content: loaderData.image },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:image", content: loaderData.image },
        ]
      : [{ title: "منتج غير موجود" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">المنتج غير موجود</h1>
      <Link to="/products" className="mt-4 inline-block underline">العودة للمنتجات</Link>
    </main>
  ),
  errorComponent: () => <main className="p-20 text-center">تعذر تحميل المنتج</main>,
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const { add } = useCart();
  const nav = useNavigate();
  const [qty, setQty] = useState(1);
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-2">
      <img src={p.image} alt={p.title} width={500} height={500} fetchPriority="high" className="aspect-square w-full rounded-2xl border bg-card object-cover" />
      <div>
        <Link to="/products" search={{ category: p.category }} className="text-sm text-accent-foreground">{p.category}</Link>
        <h1 className="mt-2 text-3xl font-bold">{p.title}</h1>
        {p.brand && <p className="mt-1 text-sm text-muted-foreground">الماركة: {p.brand}</p>}
        <div className="mt-5 flex items-baseline gap-3">
          <span className="text-3xl font-bold text-primary">{formatSAR(p.price)}</span>
          {p.regularPrice > p.price && <span className="text-muted-foreground line-through">{formatSAR(p.regularPrice)}</span>}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">السعر شامل ضريبة القيمة المضافة 15%</p>
        <p className="mt-6 leading-8">{p.description}</p>
        {p.sku && <p className="mt-3 text-xs text-muted-foreground">رمز المنتج: <span dir="ltr">{p.sku}</span></p>}
        <div className="mt-6 flex items-center gap-3">
          <div className="flex items-center rounded-lg border">
            <button aria-label="زيادة" className="p-3" onClick={() => setQty(qty + 1)}><Plus className="size-4" /></button>
            <span className="w-8 text-center">{qty}</span>
            <button aria-label="إنقاص" className="p-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="size-4" /></button>
          </div>
          <button className="flex-1 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground" onClick={() => { add(p.id, qty); toast.success("تمت الإضافة إلى السلة"); }}>أضف إلى السلة</button>
          <button className="rounded-lg bg-gold px-5 py-3 font-semibold text-primary" onClick={() => { add(p.id, qty); void nav({ to: "/checkout" }); }}>اشترِ الآن</button>
        </div>
        <ul className="mt-8 space-y-3 rounded-xl border bg-card p-5 text-sm">
          <li className="flex gap-2"><Truck className="size-5 text-accent-foreground" />توصيل خلال 2–7 أيام عمل — <Link to="/shipping-policy" className="underline">سياسة الشحن</Link></li>
          <li className="flex gap-2"><RotateCcw className="size-5 text-accent-foreground" />إرجاع خلال 7 أيام من الاستلام — <Link to="/refund-policy" className="underline">سياسة الاسترداد</Link></li>
          <li className="flex gap-2"><ShieldCheck className="size-5 text-accent-foreground" />منتج أصلي بضمان</li>
        </ul>
      </div>
    </main>
  );
}
