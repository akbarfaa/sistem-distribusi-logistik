import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Truck, Power, MapPin, Navigation2, CheckCircle2, Camera, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export const Route = createFileRoute("/driver")({
  head: () => ({
    meta: [
      { title: "Driver Console — GM TRANS" },
      { name: "description", content: "Mobile-first driver console for GM TRANS deliveries." },
    ],
  }),
  component: DriverApp,
});

function DriverApp() {
  const [gps, setGps] = useState(true);
  const [stage, setStage] = useState<"ASSIGNED" | "PICKED" | "ON_DELIVERY" | "DELIVERED">("ON_DELIVERY");
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="min-h-screen bg-navy text-primary-foreground">
      <div className="mx-auto max-w-md">
        <header className="flex items-center justify-between border-b border-navy-light/40 px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center bg-orange">
              <Truck className="h-4 w-4 text-accent-foreground" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight">GM TRANS</div>
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary-foreground/55">
                {t("driver.console")}
              </div>
            </div>
          </div>
          {/* Language Selector */}
          <div className="flex items-center border border-navy-light/40 bg-navy-dark px-1 py-1 font-mono text-[9px] uppercase tracking-wider">
            <button
              onClick={() => setLanguage("en")}
              className={`px-1.5 py-0.5 transition-colors cursor-pointer ${
                language === "en"
                  ? "bg-orange text-accent-foreground font-semibold"
                  : "text-primary-foreground/60 hover:text-primary-foreground"
              }`}
            >
              EN
            </button>
            <span className="text-navy-light/40 px-0.5">|</span>
            <button
              onClick={() => setLanguage("id")}
              className={`px-1.5 py-0.5 transition-colors cursor-pointer ${
                language === "id"
                  ? "bg-orange text-accent-foreground font-semibold"
                  : "text-primary-foreground/60 hover:text-primary-foreground"
              }`}
            >
              ID
            </button>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold">Andi P.</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-primary-foreground/55">B 9211 XYZ</div>
          </div>
        </header>

        <section className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange">{t("driver.assigned")}</div>
          <div className="mt-3 border border-navy-light/40 bg-navy-dark/50 p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-sm font-semibold">GM-2026-000123</div>
                <div className="mt-1 text-xs text-primary-foreground/60">PT Sinar Abadi</div>
              </div>
              <span className="inline-flex items-center gap-2 border border-orange/40 bg-orange/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-orange">
                <span className="status-dot bg-orange text-orange animate-pulse" /> {t("driver.status.ondelivery")}
              </span>
            </div>
            <div className="mt-5 space-y-3">
              <Leg label={t("driver.leg.pickup")} place="Jakarta — Cakung Hub" done />
              <Leg label={t("driver.leg.dest")} place="Denpasar — Sanur" active />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden border border-navy-light/40 bg-navy-light/40">
              <Mini k={t("driver.mini.cargo")} v="FMCG" />
              <Mini k={t("driver.mini.weight")} v="3.2 T" />
              <Mini k={t("driver.mini.eta")} v="29/06 14:00" />
            </div>
          </div>
        </section>

        <section className="px-5">
          <div className="border border-navy-light/40 bg-navy-dark/50 p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-foreground/60">{t("driver.gps.telemetry")}</div>
                <div className="mt-1 text-sm font-semibold">{gps ? t("driver.gps.broadcasting") : t("driver.gps.paused")}</div>
              </div>
              <button
                onClick={() => setGps((v) => !v)}
                className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-[10px] uppercase tracking-wider ${gps ? "border-success/50 bg-success/10 text-success" : "border-danger/50 bg-danger/10 text-danger"}`}
              >
                <Power className="h-3 w-3" /> {gps ? t("driver.gps.active") : t("driver.gps.off")}
              </button>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden border border-navy-light/40 bg-navy-light/40">
              <Mini k="Lat" v="−7.7543" mono />
              <Mini k="Lng" v="113.2159" mono />
              <Mini k="Ts" v="12:34:08" mono />
            </div>
          </div>
        </section>

        <section className="space-y-3 p-5">
          <button className="flex w-full items-center justify-between bg-orange px-5 py-4 text-accent-foreground transition-colors hover:bg-orange/90">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">{t("driver.btn.nav")}</span>
            <Navigation2 className="h-4 w-4" />
          </button>
          <button className="flex w-full items-center justify-between border border-navy-light/40 bg-navy-dark/50 px-5 py-4 transition-colors hover:bg-navy-light/30">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">{t("driver.btn.pod")}</span>
            <Camera className="h-4 w-4" />
          </button>
          <button
            onClick={() => setStage("DELIVERED")}
            className="flex w-full items-center justify-between border border-success/40 bg-success/10 px-5 py-4 text-success transition-colors hover:bg-success/20"
          >
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">{t("driver.btn.deliver")}</span>
            <CheckCircle2 className="h-4 w-4" />
          </button>
        </section>

        <section className="p-5 pt-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-foreground/55">
            {t("driver.next")}
          </div>
          <div className="mt-3 flex items-center justify-between border border-dashed border-navy-light/40 bg-navy-dark/30 p-4">
            <div>
              <div className="font-mono text-sm">GM-2026-000142</div>
              <div className="text-xs text-primary-foreground/55">Denpasar → Surabaya</div>
            </div>
            <ArrowRight className="h-4 w-4 text-primary-foreground/55" />
          </div>
          <div className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-primary-foreground/40">
            {t("driver.stage")} · {stage}
          </div>
        </section>
      </div>
    </div>
  );
}

function Leg({ label, place, done = false, active = false }: { label: string; place: string; done?: boolean; active?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 grid h-6 w-6 place-items-center rounded-full border border-primary-foreground/30">
        {done ? <CheckCircle2 className="h-4 w-4 text-success" /> : <MapPin className={`h-3.5 w-3.5 ${active ? "text-orange" : "text-primary-foreground/60"}`} />}
      </div>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-primary-foreground/55">{label}</div>
        <div className="text-sm">{place}</div>
      </div>
    </div>
  );
}

function Mini({ k, v, mono = false }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="bg-navy-dark p-3">
      <div className="font-mono text-[9px] uppercase tracking-wider text-primary-foreground/55">{k}</div>
      <div className={`mt-1 text-xs font-semibold ${mono ? "font-mono" : ""}`}>{v}</div>
    </div>
  );
}