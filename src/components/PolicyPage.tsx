import type { ReactNode } from "react";
import { BUSINESS } from "@/lib/store";

export function PolicyPage({ title, updated = "29/11/2026", children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">آخر تحديث: {updated} — صادرة عن {BUSINESS.nameAr} (سجل تجاري {BUSINESS.crNumber})</p>
      <div className="policy mt-8 space-y-4 leading-8">{children}</div>
    </main>
  );
}
