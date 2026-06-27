import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageHeader } from "@/components/site/PageHeader";
import { Search, MapPin, Truck, Phone, CheckCircle2, Circle } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Shipment — GM TRANS" },
      { name: "description", content: "Real-time shipment tracking for GM TRANS customers. Enter your shipment ID to view live status." },
      { property: "og:title", content: "Track Shipment — GM TRANS" },
      { property: "og:description", content: "Real-time shipment tracking and delivery timeline." },
    ],
  }),
  component: TrackPage,
});

function TrackPage() {
  const [id, setId] = useState("");
  const [shown, setShown] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageHeader
        eyebrow={t("track.eyebrow")}
        title={t("track.title")}
        description={t("track.description")}
      />
      <section className="container-pro py-14">
        <form
          onSubmit={(e) => { e.preventDefault(); setShown(true); }}
          className="flex flex-col gap-3 border border-border bg-surface p-6 sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-3 border border-border bg-background px-4">
            <Search className="h-4 w-4 text-steel" />
            <input
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="GM-2026-000123"
              className="w-full bg-transparent py-3.5 font-mono text-sm tracking-wider text-navy outline-none placeholder:text-steel/60"
            />
          </div>
          <button
            type="submit"
            className="bg-orange px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-accent-foreground transition-colors hover:bg-orange/90"
          >
            {t("track.btn.track")}
          </button>
        </form>

        {shown ? <ResultPanel /> : <EmptyState />}
      </section>
      <SiteFooter />
    </div>
  );
}

function EmptyState() {
  const { t } = useLanguage();

  return (
    <div className="mt-10 grid place-items-center border border-dashed border-border bg-surface px-6 py-20 text-center">
      <div className="grid h-12 w-12 place-items-center bg-background text-steel">
        <Truck className="h-5 w-5" />
      </div>
      <div className="mt-4 text-sm font-semibold text-navy">{t("track.empty.title")}</div>
      <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
        {t("track.empty.desc")}
      </div>
    </div>
  );
}

function ResultPanel() {
  const { t } = useLanguage();

  const timeline = [
    { t: t("track.timeline.created"), at: "27 Jun 2026 · 08:12", done: true, hub: "Jakarta — Cakung Hub" },
    { t: t("track.timeline.assigned"), at: "27 Jun 2026 · 08:48", done: true, hub: t("track.timeline.hub.assigned") },
    { t: t("track.timeline.pickup"), at: "27 Jun 2026 · 10:24", done: true, hub: t("track.timeline.hub.pickup") },
    { t: t("track.timeline.route"), at: "27 Jun 2026 · 11:02", done: true, hub: t("track.timeline.hub.route"), active: true },
    { t: t("track.timeline.delivered"), at: "ETA 29 Jun 2026 · 14:00", done: false, hub: "Denpasar — Sanur" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-10 grid gap-px border border-border bg-border lg:grid-cols-3"
    >
      <div className="bg-background p-7 lg:col-span-2">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">{t("track.result.id")}</div>
            <div className="mt-1.5 font-mono text-2xl font-semibold text-navy">GM-2026-000123</div>
          </div>
          <span className="inline-flex items-center gap-2 border border-orange/40 bg-orange/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-orange">
            <span className="status-dot bg-orange text-orange animate-pulse" /> {t("track.result.status")}
          </span>
        </div>

        <div className="mt-6 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
          <Cell label={t("track.result.origin")} value="Jakarta, ID" />
          <Cell label={t("track.result.dest")} value="Denpasar, ID" />
          <Cell label={t("track.result.eta")} value="29 Jun · 14:00" mono />
        </div>

        <div className="relative mt-8 h-64 overflow-hidden border border-border bg-navy">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M5,30 C25,10 55,40 95,18" stroke="oklch(0.70 0.18 45)" strokeWidth="0.5" strokeDasharray="1.5 1.5" fill="none" />
          </svg>
          {[
            { x: 5, y: 60, label: "JKT" },
            { x: 55, y: 75, label: "SUB", active: true },
            { x: 95, y: 32, label: "DPS" },
          ].map((p) => (
            <div key={p.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <div className="relative">
                {p.active ? <span className="absolute inset-0 -m-2 animate-ping rounded-full bg-orange/40" /> : null}
                <span className={`relative grid h-3 w-3 place-items-center rounded-full ring-2 ring-navy ${p.active ? "bg-orange" : "bg-primary-foreground"}`} />
              </div>
              <div className="mt-2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-wider text-primary-foreground/80">{p.label}</div>
            </div>
          ))}
          <div className="absolute bottom-3 left-3 border border-primary-foreground/15 bg-navy-dark/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-primary-foreground/80 backdrop-blur">
            {t("track.result.sync")}
          </div>
        </div>
      </div>

      <div className="space-y-px bg-border">
        <div className="bg-background p-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">{t("track.result.vehicle")}</div>
          <div className="mt-3 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center bg-navy text-primary-foreground">
              <Truck className="h-4 w-4" />
            </div>
            <div>
              <div className="font-mono text-sm font-semibold text-navy">B 9211 XYZ</div>
              <div className="text-xs text-steel">CDD Double · 6 Ton</div>
            </div>
          </div>
        </div>
        <div className="bg-background p-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">{t("track.result.driver")}</div>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-navy">Andi Pratama</div>
              <div className="text-xs text-steel">7 yrs · Java–Bali corridor</div>
            </div>
            <a href="tel:+62" className="grid h-9 w-9 place-items-center border border-border text-navy hover:bg-secondary">
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="bg-background p-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">{t("track.result.location")}</div>
          <div className="mt-3 flex items-start gap-2 text-sm text-navy">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            Probolinggo, East Java
          </div>
          <div className="mt-1 font-mono text-[11px] text-steel">−7.7543 · 113.2159 · 12:34 WIB</div>
        </div>
      </div>

      <div className="bg-background p-7 lg:col-span-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">{t("track.result.timeline")}</div>
        <ol className="mt-6 grid gap-6 sm:grid-cols-5">
          {timeline.map((s, i) => (
            <li key={s.t} className="relative">
              {i < timeline.length - 1 ? (
                <span className={`absolute left-3 top-3 hidden h-px w-full sm:block ${s.done ? "bg-orange" : "bg-border"}`} />
              ) : null}
              <div className="flex items-center gap-3 sm:block">
                {s.done ? (
                  <CheckCircle2 className={`h-6 w-6 ${s.active ? "text-orange" : "text-navy"}`} fill={s.active ? "currentColor" : "none"} />
                ) : (
                  <Circle className="h-6 w-6 text-steel" />
                )}
                <div className="sm:mt-3">
                  <div className="text-sm font-semibold text-navy">{s.t}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-steel">{s.at}</div>
                  <div className="mt-1 text-xs text-steel">{s.hub}</div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
}

function Cell({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="bg-background p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">{label}</div>
      <div className={`mt-1.5 text-sm font-semibold text-navy ${mono ? "font-mono" : ""}`}>{value}</div>
    </div>
  );
}