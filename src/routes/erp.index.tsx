import { createFileRoute } from "@tanstack/react-router";
import { Truck, PackageCheck, Activity, Wrench, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";
import { useLanguage } from "@/lib/LanguageContext";

export const Route = createFileRoute("/erp/")({
  component: ErpDashboard,
});

const volume = [
  { d: "Mon", v: 142 }, { d: "Tue", v: 168 }, { d: "Wed", v: 154 },
  { d: "Thu", v: 192 }, { d: "Fri", v: 218 }, { d: "Sat", v: 176 }, { d: "Sun", v: 124 },
];
const lanes = [
  { l: "JKT–BDG", v: 86 }, { l: "JKT–SRG", v: 142 }, { l: "JKT–SUB", v: 198 },
  { l: "SUB–DPS", v: 124 }, { l: "BDG–JOG", v: 58 },
];

function ErpDashboard() {
  const { t, language } = useLanguage();
  const hour = new Date().getHours();
  
  const getGreeting = () => {
    if (hour < 12) return t("erp.greet.morning");
    if (hour < 18) return t("erp.greet.afternoon");
    return t("erp.greet.evening");
  };

  const activityFeed = [
    { id: "GM-2026-000131", t: `${t("track.timeline.delivered")} · Surabaya`, time: "12:42" },
    { id: "GM-2026-000128", t: `${t("track.timeline.pickup")} · Bandung`, time: "12:18" },
    { id: "GM-2026-000124", t: `${t("track.timeline.assigned")} · Andi`, time: "11:56" },
    { id: "GM-2026-000123", t: `${t("track.timeline.route")} · JKT → DPS`, time: "11:02" },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-steel">
            {t("erp.overview")} · {new Date().toLocaleDateString(language === "en" ? "en-GB" : "id-ID", { weekday: "long", day: "2-digit", month: "short", year: "numeric" })}
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy">
            {getGreeting()}, Admin
          </h1>
        </div>
        <div className="flex items-center gap-2 border border-success/30 bg-success/10 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-success">
          <span className="status-dot bg-success text-success" /> {t("erp.sys.ops")}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label={t("erp.kpi.active")} value="124" delta="+8" trend="up" icon={PackageCheck} />
        <Kpi label={t("erp.kpi.vehicles")} value="38" delta="+3" trend="up" icon={Truck} />
        <Kpi label={t("erp.kpi.ontime")} value="97%" delta="+1.2%" trend="up" icon={Activity} accent />
        <Kpi label={t("erp.kpi.alerts")} value="5" delta="-2" trend="down" icon={Wrench} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title={t("erp.chart.volume")} subtitle={t("erp.chart.days")} className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={volume}>
              <defs>
                <linearGradient id="vol" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.70 0.18 45)" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="oklch(0.70 0.18 45)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.90 0.01 250)" vertical={false} />
              <XAxis dataKey="d" stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "#0B1F33", border: "none", color: "white", fontSize: 12 }} />
              <Area type="monotone" dataKey="v" stroke="oklch(0.70 0.18 45)" strokeWidth={2} fill="url(#vol)" />
            </AreaChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title={t("erp.fleet.status")} subtitle={t("erp.fleet.realtime")}>
          <ul className="space-y-3 pt-1">
            {[
              { k: t("erp.fleet.ondelivery"), v: 38, c: "bg-orange" },
              { k: t("erp.fleet.idle"), v: 14, c: "bg-success" },
              { k: t("erp.fleet.maintenance"), v: 5, c: "bg-warning" },
              { k: t("erp.fleet.offline"), v: 2, c: "bg-danger" },
            ].map((r) => (
              <li key={r.k}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-navy">{r.k}</span>
                  <span className="font-mono font-semibold text-navy">{r.v}</span>
                </div>
                <div className="mt-2 h-1.5 bg-secondary">
                  <div className={`h-full ${r.c}`} style={{ width: `${(r.v / 59) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title={t("erp.lane.perf")} subtitle={t("erp.lane.route")} className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={lanes}>
              <CartesianGrid stroke="oklch(0.90 0.01 250)" vertical={false} />
              <XAxis dataKey="l" stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="oklch(0.58 0.025 250)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "#0B1F33", border: "none", color: "white", fontSize: 12 }} />
              <Bar dataKey="v" fill="oklch(0.22 0.045 250)" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title={t("erp.feed")} subtitle={t("erp.feed.events")}>
          <ul className="space-y-4 pt-1 text-sm">
            {activityFeed.map((a) => (
              <li key={a.id} className="flex items-start gap-3 border-b border-border pb-3 last:border-0">
                <span className="status-dot mt-1.5 bg-orange text-orange" />
                <div className="flex-1">
                  <div className="font-mono text-[11px] text-steel">{a.id}</div>
                  <div className="text-navy">{a.t}</div>
                </div>
                <div className="font-mono text-[11px] text-steel">{a.time}</div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

function Kpi({
  label, value, delta, trend, icon: Icon, accent = false,
}: {
  label: string; value: string; delta: string; trend: "up" | "down"; icon: any; accent?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <div className={`relative overflow-hidden border border-border bg-background p-5 ${accent ? "ring-1 ring-orange/30" : ""}`}>
      <div className="flex items-start justify-between">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">{label}</div>
        <Icon className={`h-4 w-4 ${accent ? "text-orange" : "text-steel"}`} />
      </div>
      <div className="mt-4 font-mono text-3xl font-semibold tracking-tight text-navy">{value}</div>
      <div className={`mt-2 inline-flex items-center gap-1 font-mono text-[11px] ${trend === "up" ? "text-success" : "text-danger"}`}>
        {trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />} {delta}
        <span className="text-steel">{t("erp.vs.yesterday")}</span>
      </div>
      <div className={`absolute inset-x-0 bottom-0 h-0.5 ${accent ? "bg-orange" : "bg-navy"}`} />
    </div>
  );
}

function Panel({
  title, subtitle, children, className = "",
}: { title: string; subtitle?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`border border-border bg-background p-5 ${className}`}>
      <div className="mb-4 flex items-baseline justify-between">
        <div>
          <div className="text-sm font-semibold text-navy">{title}</div>
          {subtitle ? <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">{subtitle}</div> : null}
        </div>
      </div>
      {children}
    </section>
  );
}