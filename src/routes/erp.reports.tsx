import { createFileRoute } from "@tanstack/react-router";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";

export const Route = createFileRoute("/erp/reports")({
  component: ReportsPage,
});

const monthly = [
  { m: "Jan", vol: 3800, otd: 95 }, { m: "Feb", vol: 4100, otd: 96 },
  { m: "Mar", vol: 4520, otd: 97 }, { m: "Apr", vol: 4750, otd: 96 },
  { m: "May", vol: 5020, otd: 97 }, { m: "Jun", vol: 5200, otd: 98 },
];
const util = [
  { v: "Blind Van", u: 78 }, { v: "CDE 2T", u: 86 }, { v: "CDD 6T", u: 92 },
];
const mix = [
  { name: "Distribution", value: 58, c: "oklch(0.22 0.045 250)" },
  { name: "Dedicated", value: 27, c: "oklch(0.70 0.18 45)" },
  { name: "Moving", value: 15, c: "oklch(0.58 0.025 250)" },
];

function ReportsPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-steel">Insights</div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy">Operational Reports</h1>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Shipment Volume & On-Time Delivery" subtitle="Trailing 6 months" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthly}>
              <CartesianGrid stroke="oklch(0.90 0.01 250)" vertical={false} />
              <XAxis dataKey="m" stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis yAxisId="l" stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis yAxisId="r" orientation="right" stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} domain={[90, 100]} />
              <Tooltip contentStyle={{ background: "#0B1F33", border: "none", color: "white", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11, color: "oklch(0.58 0.025 250)" }} />
              <Line yAxisId="l" type="monotone" dataKey="vol" name="Shipments" stroke="oklch(0.22 0.045 250)" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line yAxisId="r" type="monotone" dataKey="otd" name="On-Time %" stroke="oklch(0.70 0.18 45)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Service Mix" subtitle="Revenue share">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={mix} dataKey="value" innerRadius={60} outerRadius={90} stroke="white" strokeWidth={2}>
                {mix.map((m) => <Cell key={m.name} fill={m.c} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#0B1F33", border: "none", color: "white", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11, color: "oklch(0.58 0.025 250)" }} />
            </PieChart>
          </ResponsiveContainer>
        </Panel>
      </div>

      <Panel title="Fleet Utilization" subtitle="By vehicle class">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={util} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid stroke="oklch(0.90 0.01 250)" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} unit="%" />
            <YAxis type="category" dataKey="v" stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: "#0B1F33", border: "none", color: "white", fontSize: 12 }} />
            <Bar dataKey="u" fill="oklch(0.70 0.18 45)" radius={[0, 2, 2, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Panel>
    </div>
  );
}

function Panel({ title, subtitle, children, className = "" }: { title: string; subtitle?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`border border-border bg-background p-5 ${className}`}>
      <div className="mb-4">
        <div className="text-sm font-semibold text-navy">{title}</div>
        {subtitle ? <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">{subtitle}</div> : null}
      </div>
      {children}
    </section>
  );
}