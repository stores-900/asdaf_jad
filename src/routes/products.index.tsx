import { createFileRoute, Link } from "@tanstack/react-router";
import { CATEGORIES, PRODUCTS } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/products/")({
  validateSearch: (s: Record<string, unknown>): { category?: string } =>
    typeof s["category"] === "string" ? { category: s["category"] } : {},
  head: () => ({ meta: [{ title: "جميع المنتجات | أصداف للحقائب" }, { name: "description", content: "تصفح حقائب السفر والظهر والعمل والإكسسوارات بأسعار شاملة الضريبة." }, { property: "og:title", content: "جميع المنتجات | أصداف للحقائب" }, { property: "og:description", content: "تصفح حقائب السفر والظهر والعمل والإكسسوارات بأسعار شاملة الضريبة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Products,
});

function Products() {
  const { category } = Route.useSearch();
  const list = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  const chip = "rounded-full border px-4 py-1.5 text-sm";
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">{category ?? "جميع المنتجات"}</h1>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link to="/products" search={{}} className={`${chip} ${!category ? "bg-primary text-primary-foreground" : "bg-card"}`}>الكل</Link>
        {CATEGORIES.map((c) => (
          <Link key={c} to="/products" search={{ category: c }} className={`${chip} ${category === c ? "bg-primary text-primary-foreground" : "bg-card"}`}>{c}</Link>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{list.length} منتج</p>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        {list.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </main>
  );
}
