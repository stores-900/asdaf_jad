import { Link } from "@tanstack/react-router";
import { formatSAR, type Product } from "@/lib/store";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link to="/products/$id" params={{ id: p.id }} className="group overflow-hidden rounded-xl border bg-card transition hover:shadow-lg">
      <div className="aspect-square overflow-hidden bg-muted">
        <img src={p.image} alt={p.title} loading="lazy" width={500} height={500} className="size-full object-cover transition group-hover:scale-105" />
      </div>
      <div className="p-4">
        <p className="text-xs text-muted-foreground">{p.category}</p>
        <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold">{p.title}</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-bold text-primary">{formatSAR(p.price)}</span>
          {p.regularPrice > p.price && <span className="text-xs text-muted-foreground line-through">{formatSAR(p.regularPrice)}</span>}
        </div>
      </div>
    </Link>
  );
}
