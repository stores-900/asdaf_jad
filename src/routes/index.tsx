import { createFileRoute, Link } from "@tanstack/react-router";
import { Truck, ShieldCheck, RotateCcw, CreditCard } from "lucide-react";
import { BUSINESS, CATEGORIES, PRODUCTS } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "الرئيسية | أصداف للحقائب" }, { name: "description", content: "حقائب سفر وظهر وعمل أصلية بضمان، مع توصيل لجميع مناطق المملكة." }, { property: "og:title", content: "الرئيسية | أصداف للحقائب" }, { property: "og:description", content: "حقائب سفر وظهر وعمل أصلية بضمان، مع توصيل لجميع مناطق المملكة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Index,
});

function Index() {
  const featured = CATEGORIES.map((c) => PRODUCTS.find((p) => p.category === c)!).concat(PRODUCTS.slice(20, 25));
  return (
    <main>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-gold">{BUSINESS.nameAr}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">رفيقك في كل رحلة<br />حقائب تدوم معك</h1>
            <p className="mt-5 max-w-md opacity-85">حقائب سفر صلبة وقماشية، حقائب ظهر وعمل، ومنظمات سفر — بضمان، وتوصيل لجميع مناطق المملكة العربية السعودية.</p>
            <div className="mt-8 flex gap-3">
              <Link to="/products" className="rounded-lg bg-gold px-6 py-3 font-semibold text-primary">تسوق الآن</Link>
              <Link to="/shipping-policy" className="rounded-lg border border-primary-foreground/30 px-6 py-3">معلومات الشحن</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PRODUCTS.slice(14, 18).map((p, i) => (
              <img key={p.id} src={p.image} alt={p.title} width={500} height={500} fetchPriority={i === 0 ? "high" : "auto"} className="aspect-square rounded-xl bg-card object-cover" />
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-10 md:grid-cols-4">
        {[
          [Truck, "توصيل لكل المناطق", "خلال 2–7 أيام عمل"],
          [RotateCcw, "استرجاع خلال 7 أيام", "وفق سياسة الاسترداد"],
          [ShieldCheck, "منتجات أصلية", "بضمان من الوكيل"],
          [CreditCard, "دفع آمن", "مدى، فيزا، ماستركارد"],
        ].map(([Icon, t, d]) => {
          const I = Icon as typeof Truck;
          return (
            <div key={t as string} className="flex items-center gap-3 rounded-xl border bg-card p-4">
              <I className="size-7 shrink-0 text-accent-foreground" />
              <div><p className="text-sm font-bold">{t as string}</p><p className="text-xs text-muted-foreground">{d as string}</p></div>
            </div>
          );
        })}
      </section>
      <section className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-bold">تسوق حسب القسم</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link key={c} to="/products" search={{ category: c }} className="rounded-full border bg-card px-4 py-2 text-sm hover:bg-accent">{c}</Link>
          ))}
        </div>
        <h2 className="mt-12 text-2xl font-bold">منتجات مختارة</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.slice(0, 12).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </main>
  );
}
