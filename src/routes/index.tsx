import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Truck,
  MapPin,
  ShieldCheck,
  Clock,
  Activity,
  Package,
  Users,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import heroImg from "@/assets/hero-truck.jpg";
import warehouseImg from "@/assets/warehouse.jpg";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useLanguage } from "@/lib/LanguageContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GM TRANS — Reliable Ground Transportation Across Java & Bali" },
      { name: "description", content: "Integrated logistics solutions with professional fleet management and transparent shipment monitoring across Indonesia." },
      { property: "og:title", content: "GM TRANS — Digital Logistics Platform" },
      { property: "og:description", content: "Integrated logistics solutions with professional fleet management and transparent shipment monitoring." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <Metrics />
      <Services />
      <Operations />
      <CTA />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-navy text-primary-foreground">
      <img
        src={heroImg}
        alt="GM TRANS logistics truck on Indonesian highway"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="container-pro relative grid gap-12 py-24 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-primary-foreground/80 backdrop-blur"
          >
            <span className="status-dot bg-orange text-orange" />
            {t("home.version")}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {t("home.hero.title")}{" "}
            <span className="text-orange">{t("home.hero.highlight")}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/75"
          >
            {t("home.hero.description")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-orange px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-accent-foreground transition-all hover:bg-orange/90"
            >
              {t("home.hero.btn.request")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/track"
              className="inline-flex items-center gap-2 border border-primary-foreground/30 bg-primary-foreground/5 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-foreground/10"
            >
              {t("home.hero.btn.track")}
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5"
        >
          <LiveOpsCard />
        </motion.div>
      </div>
    </section>
  );
}

function LiveOpsCard() {
  const { t } = useLanguage();

  return (
    <div className="border border-primary-foreground/15 bg-navy-dark/70 p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/60">
          {t("home.ops.title")}
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-orange">
          <span className="status-dot bg-orange text-orange animate-pulse" /> {t("home.ops.online")}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {[
          { k: t("home.ops.kpi.active"), v: "124", trend: "+8" },
          { k: t("home.ops.kpi.vehicles"), v: "38", trend: "+3" },
          { k: t("home.ops.kpi.ontime"), v: "97%", trend: "+1.2%" },
          { k: t("home.ops.kpi.coverage"), v: "42", trend: "Java+Bali" },
        ].map((m) => (
          <div key={m.k} className="border border-primary-foreground/10 bg-primary-foreground/[0.03] p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-foreground/55">
              {m.k}
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold tracking-tight">{m.v}</div>
            <div className="mt-1 font-mono text-[11px] text-orange">{m.trend}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 border-t border-primary-foreground/10 pt-4">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/55">
          {t("home.ops.last.event")}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="font-mono text-sm">GM-2026-000123</div>
            <div className="text-xs text-primary-foreground/60">{t("home.ops.route")}</div>
          </div>
          <span className="border border-orange/40 bg-orange/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-orange">
            ● {t("home.ops.status.delivery")}
          </span>
        </div>
      </div>
    </div>
  );
}

function Metrics() {
  const { t } = useLanguage();

  const stats = [
    { v: "12+", k: t("home.metrics.years") },
    { v: "5,200+", k: t("home.metrics.shipments") },
    { v: "98.6%", k: t("home.metrics.success") },
    { v: "42", k: t("home.metrics.covered") },
  ];
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-pro grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.k} className="bg-surface px-6 py-10">
            <div className="font-mono text-4xl font-semibold tracking-tight text-navy">{s.v}</div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
              {s.k}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const { t } = useLanguage();

  const items = [
    {
      icon: Package,
      tag: t("home.services.svc1.tag"),
      title: t("home.services.svc1.title"),
      body: t("home.services.svc1.body"),
    },
    {
      icon: Truck,
      tag: t("home.services.svc2.tag"),
      title: t("home.services.svc2.title"),
      body: t("home.services.svc2.body"),
    },
    {
      icon: Users,
      tag: t("home.services.svc3.tag"),
      title: t("home.services.svc3.title"),
      body: t("home.services.svc3.body"),
    },
  ];
  return (
    <section id="services" className="bg-background py-24">
      <div className="container-pro">
        <SectionLabel eyebrow={t("home.services.eyebrow")} title={t("home.services.title")} />
        <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-3">
          {items.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-background p-8 transition-colors hover:bg-surface"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center bg-navy text-primary-foreground">
                  <s.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                  {s.tag}
                </div>
              </div>
              <h3 className="mt-7 text-xl font-semibold tracking-tight text-navy">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel">{s.body}</p>
              <div className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-orange opacity-0 transition-opacity group-hover:opacity-100">
                {t("home.services.learn")} <ArrowRight className="h-3 w-3" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-orange transition-transform duration-500 group-hover:scale-x-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Operations() {
  const { t } = useLanguage();

  const features = [
    { icon: Activity, t: t("home.ops.feat1.title"), d: t("home.ops.feat1.desc") },
    { icon: ShieldCheck, t: t("home.ops.feat2.title"), d: t("home.ops.feat2.desc") },
    { icon: Clock, t: t("home.ops.feat3.title"), d: t("home.ops.feat3.desc") },
    { icon: BarChart3, t: t("home.ops.feat4.title"), d: t("home.ops.feat4.desc") },
  ];
  return (
    <section className="bg-surface py-24">
      <div className="container-pro grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel eyebrow={t("home.ops.eyebrow")} title={t("home.ops.mainTitle")} align="left" />
          <p className="mt-6 text-base leading-relaxed text-steel">
            {t("home.ops.description")}
          </p>
          <ul className="mt-8 space-y-4">
            {features.map((f) => (
              <li key={f.t} className="flex gap-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center border border-border bg-background">
                  <f.icon className="h-4 w-4 text-orange" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy">{f.t}</div>
                  <div className="mt-1 text-sm text-steel">{f.d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden border border-border">
            <img
              src={warehouseImg}
              alt="GM TRANS warehouse operations"
              width={1280}
              height={800}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 grid grid-cols-3 gap-px bg-navy-light/40">
              {[
                { k: t("home.ops.stat.hubs"), v: "07" },
                { k: t("home.ops.stat.lanes"), v: "23" },
                { k: t("home.ops.stat.service"), v: "Java · Bali" },
              ].map((m) => (
                <div key={m.k} className="bg-navy/95 p-5 backdrop-blur">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/55">
                    {m.k}
                  </div>
                  <div className="mt-1.5 font-mono text-xl font-semibold text-primary-foreground">
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const { t } = useLanguage();

  return (
    <section className="bg-navy text-primary-foreground">
      <div className="container-pro grid items-center gap-10 py-20 lg:grid-cols-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange">
            {t("home.cta.eyebrow")}
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {t("home.cta.title")}
          </h2>
          <p className="mt-4 max-w-lg text-primary-foreground/70">
            {t("home.cta.desc")}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-orange px-7 py-4 text-sm font-semibold uppercase tracking-wider text-accent-foreground transition-all hover:bg-orange/90"
          >
            {t("home.cta.btn.quote")} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/track"
            className="inline-flex items-center justify-center gap-2 border border-primary-foreground/25 px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-foreground/10"
          >
            {t("home.cta.btn.track")}
          </Link>
        </div>
      </div>
      <div className="border-t border-navy-light/40">
        <div className="container-pro flex flex-wrap items-center justify-between gap-4 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary-foreground/60">
          {[t("home.cta.value1"), t("home.cta.value2"), t("home.cta.value3"), t("home.cta.value4")].map((v) => (
            <span key={v} className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-orange" />
              {v}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-orange" style={{ justifyContent: align === "center" ? "center" : "flex-start" }}>
        <span className="h-px w-8 bg-orange" />
        {eyebrow}
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{title}</h2>
    </div>
  );
}

