"use client";
import { track } from "@/lib/tracking";

export function FaqList({ items, page }: { items: readonly (readonly [string, string])[]; page: string }) {
  return (
    <div>
      {items.map(([q, a]) => (
        <details key={q} onToggle={(e) => { if ((e.currentTarget as HTMLDetailsElement).open) track("faq_open", { page_type: page, question: q }); }}>
          <summary>{q}</summary><p>{a}</p>
        </details>
      ))}
    </div>
  );
}
