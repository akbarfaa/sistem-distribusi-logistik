import { createFileRoute } from "@tanstack/react-router";
import { Truck, Navigation2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/erp/tracking")({
  component: LiveTracking,
});

const trucks = [
  { id: "B 9211 XYZ", driver: "Andi", status: "ON DELIVERY", color: "bg-orange", x: 38, y: 62, route: "JKT → DPS", speed: "78 km/h" },
  { id: "D 1188 PQR", driver: "Hadi", status: "ON DELIVERY", color: "bg-orange", x: 22, y: 54, route: "BDG → JOG", speed: "62 km/h" },
  { id: "B 9402 KLM", driver: "Rizal", status: "ARRIVED", color: "bg-success", x: 72, y: 42, route: "JKT → SUB", speed: "—" },
  { id: "H 7720 GHI", driver: "Yusuf", status: "ON DELIVERY", color: "bg-orange", x: 54, y: 38, route: "SRG → SUB", speed: "54 km/h" },
  { id: "L 9981 RST", driver: "Eko", status: "MAINTENANCE", color: "bg-warning", x: 88, y: 70, route: "Garage DPS", speed: "—" },
];

function LiveTracking() {
  const [sel, setSel] = useState(trucks[0]);
  return (
    <div className="grid grid-cols-1 gap-px bg-border lg:grid-cols-[1fr_360px]">
      <div className="relative h-[calc(100vh-4rem)] bg-navy">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <svg viewBox="0 0 100 56" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path
            d="M2,32 C10,20 22,18 30,24 C42,32 50,18 60,22 C72,28 82,22 92,28 L98,32 L98,42 C88,46 78,40 68,44 C58,48 48,42 36,46 C24,50 14,44 6,46 Z"
            fill="oklch(0.32 0.05 250 / 0.55)"
            stroke="oklch(0.70 0.18 45 / 0.30)"
            strokeWidth="0.2"
          />
        </svg>
        {trucks.map((t) => (
          <button
            key={t.id}
            onClick={() => setSel(t)}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${t.x}%`, top: `${t.y}%` }}
          >
            <div className="relative">
              <span className={`absolute inset-0 -m-2 animate-ping rounded-full ${t.color} opacity-40`} />
              <span className={`relative grid h-7 w-7 place-items-center rounded-full ${t.color} text-accent-foreground ring-2 ring-navy`}>
                <Truck className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className={`mt-2 -translate-x-1/2 whitespace-nowrap border border-primary-foreground/15 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-primary-foreground backdrop-blur ${sel.id === t.id ? "bg-orange/80" : "bg-navy-dark/80"}`}>
              {t.id}
            </div>
          </button>
        ))}
        <div className="absolute left-4 top-4 border border-primary-foreground/15 bg-navy-dark/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/80 backdrop-blur">
          Live Fleet · {trucks.length} units tracked
        </div>
      </div>
      <aside className="bg-background">
        <div className="border-b border-border p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">Selected Vehicle</div>
          <div className="mt-2 font-mono text-xl font-semibold text-navy">{sel.id}</div>
          <div className="mt-1 text-sm text-steel">Driver · {sel.driver}</div>
          <div className="mt-4 inline-flex items-center gap-2 border border-orange/30 bg-orange/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-orange">
            <span className="status-dot bg-orange text-orange" /> {sel.status}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border">
            <Stat k="Route" v={sel.route} />
            <Stat k="Speed" v={sel.speed} />
            <Stat k="Latitude" v="−7.7543" />
            <Stat k="Longitude" v="113.2159" />
          </div>
          <button className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-navy px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-primary-foreground hover:bg-navy-light">
            <Navigation2 className="h-3.5 w-3.5" /> Open route detail
          </button>
        </div>
        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">All Units</div>
          <ul className="mt-3 space-y-2">
            {trucks.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => setSel(t)}
                  className={`flex w-full items-center justify-between border px-3 py-2.5 text-left transition-colors ${sel.id === t.id ? "border-orange bg-orange/5" : "border-border hover:bg-surface"}`}
                >
                  <div>
                    <div className="font-mono text-[12.5px] font-semibold text-navy">{t.id}</div>
                    <div className="text-xs text-steel">{t.driver} · {t.route}</div>
                  </div>
                  <span className={`status-dot ${t.color} text-orange`} style={{ color: "currentColor" }} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-background p-3">
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">{k}</div>
      <div className="mt-1 font-mono text-[12px] font-semibold text-navy">{v}</div>
    </div>
  );
}