import { Construction } from "lucide-react";

export function Stub({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="p-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-steel">{subtitle}</div>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy">{title}</h1>
      <div className="mt-8 grid place-items-center border border-dashed border-border bg-background px-6 py-24 text-center">
        <div className="grid h-12 w-12 place-items-center bg-surface text-steel">
          <Construction className="h-5 w-5" />
        </div>
        <div className="mt-4 text-sm font-semibold text-navy">Module ready for integration</div>
        <div className="mt-1 max-w-md font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
          Backend endpoints, schemas, and role policies will be wired in the next operational sprint.
        </div>
      </div>
    </div>
  );
}