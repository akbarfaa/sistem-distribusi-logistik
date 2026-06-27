import { createFileRoute } from "@tanstack/react-router";
import { Search, Plus, Filter, Download } from "lucide-react";

export const Route = createFileRoute("/erp/shipments")({
  component: ShipmentsPage,
});

const STATUSES = {
  CREATED: { label: "Created", c: "text-steel border-steel/40 bg-steel/10" },
  ASSIGNED: { label: "Assigned", c: "text-navy border-navy/30 bg-navy/5" },
  PICKED: { label: "Picked Up", c: "text-warning border-warning/40 bg-warning/10" },
  ON_DELIVERY: { label: "On Delivery", c: "text-orange border-orange/40 bg-orange/10" },
  DELIVERED: { label: "Delivered", c: "text-success border-success/40 bg-success/10" },
} as const;

const rows = [
  { id: "GM-2026-000131", cust: "PT Sinar Abadi", from: "Jakarta", to: "Surabaya", cargo: "FMCG Pallet", weight: "3.2 T", vehicle: "B 9402 KLM", driver: "Rizal", status: "DELIVERED" },
  { id: "GM-2026-000130", cust: "CV Mitra Niaga", from: "Bandung", to: "Yogyakarta", cargo: "Apparel", weight: "1.1 T", vehicle: "D 1188 PQR", driver: "Hadi", status: "ON_DELIVERY" },
  { id: "GM-2026-000129", cust: "PT Bintang Mas", from: "Jakarta", to: "Semarang", cargo: "Spare Parts", weight: "2.8 T", vehicle: "B 9210 ABC", driver: "Sukma", status: "ON_DELIVERY" },
  { id: "GM-2026-000128", cust: "PT Karya Lestari", from: "Bandung", to: "Jakarta", cargo: "Electronics", weight: "0.6 T", vehicle: "B 8911 LMN", driver: "Tono", status: "PICKED" },
  { id: "GM-2026-000127", cust: "PT Surya Logistik", from: "Surabaya", to: "Denpasar", cargo: "Project Cargo", weight: "5.4 T", vehicle: "L 9981 RST", driver: "Eko", status: "ASSIGNED" },
  { id: "GM-2026-000126", cust: "PT Mega Pangan", from: "Jakarta", to: "Bandung", cargo: "Cold Chain", weight: "1.8 T", vehicle: "B 9001 XYZ", driver: "Bambang", status: "CREATED" },
  { id: "GM-2026-000125", cust: "PT Anugerah Jaya", from: "Semarang", to: "Surabaya", cargo: "FMCG", weight: "4.0 T", vehicle: "H 7720 GHI", driver: "Yusuf", status: "DELIVERED" },
] as const;

function ShipmentsPage() {
  return (
    <div className="p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-steel">Operations</div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy">Shipments</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 border border-border bg-background px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-navy hover:bg-surface">
            <Filter className="h-3.5 w-3.5" /> Filter
          </button>
          <button className="inline-flex items-center gap-2 border border-border bg-background px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-navy hover:bg-surface">
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button className="inline-flex items-center gap-2 bg-orange px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-accent-foreground hover:bg-orange/90">
            <Plus className="h-3.5 w-3.5" /> New Shipment
          </button>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3 border border-border bg-background px-4 py-2.5">
        <Search className="h-4 w-4 text-steel" />
        <input placeholder="Search by shipment ID, customer, vehicle, driver…" className="flex-1 bg-transparent text-sm outline-none" />
        <span className="font-mono text-[11px] text-steel">{rows.length} results</span>
      </div>

      <div className="mt-4 overflow-hidden border border-border bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left">
              <tr className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                {["Shipment ID", "Customer", "Route", "Cargo", "Weight", "Vehicle", "Driver", "Status"].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const s = STATUSES[r.status as keyof typeof STATUSES];
                return (
                  <tr key={r.id} className="border-t border-border transition-colors hover:bg-surface">
                    <td className="px-4 py-3 font-mono text-[12.5px] font-semibold text-navy">{r.id}</td>
                    <td className="px-4 py-3 text-navy">{r.cust}</td>
                    <td className="px-4 py-3 text-navy">
                      <span className="font-mono text-xs text-steel">{r.from}</span>
                      <span className="mx-1.5 text-steel">→</span>
                      <span className="font-mono text-xs">{r.to}</span>
                    </td>
                    <td className="px-4 py-3 text-navy">{r.cargo}</td>
                    <td className="px-4 py-3 font-mono text-xs text-navy">{r.weight}</td>
                    <td className="px-4 py-3 font-mono text-xs text-navy">{r.vehicle}</td>
                    <td className="px-4 py-3 text-navy">{r.driver}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-2 border px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${s.c}`}>
                        ● {s.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}