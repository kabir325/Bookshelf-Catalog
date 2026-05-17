import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClass = cn(
  "h-11 w-full rounded-xl border border-ink/12 bg-paper/75 px-3 text-sm text-ink shadow-card",
  "placeholder:text-ink/45",
  "focus:border-ink/25 focus:bg-paper/90 focus:shadow-ring",
);

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-paper/60 p-6 shadow-card">
      <div className="font-display text-lg font-semibold tracking-tight text-ink">
        {title}
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </div>
  );
}

export function TwoCol({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2">{children}</div>;
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <div className="text-xs font-medium tracking-wide text-ink/70">{label}</div>
      <div className="mt-2">{children}</div>
    </label>
  );
}

