import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageHeader } from "@/components/site/PageHeader";
import { useLanguage } from "@/lib/LanguageContext";
import vanImg from "@/assets/fleet-van.jpg";
import cdeImg from "@/assets/fleet-cde.jpg";
import cddImg from "@/assets/fleet-cdd.jpg";

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Fleet — GM TRANS Vehicles" },
      { name: "description", content: "Blind Van, CDE, and CDD Double trucks — operational fleet of GM TRANS." },
      { property: "og:title", content: "GM TRANS Fleet" },
      { property: "og:description", content: "Operational fleet for inland logistics across Java & Bali." },
    ],
  }),
  component: FleetPage,
});

function FleetPage() {
  const { t } = useLanguage();

  const fleetList = [
    {
      img: vanImg,
      code: "BV-800",
      name: t("fleet.van.name"),
      cap: "800 Kg",
      range: t("fleet.van.range"),
      use: t("fleet.van.use"),
    },
    {
      img: cdeImg,
      code: "CDE-2T",
      name: t("fleet.cde.name"),
      cap: "2 Ton",
      range: t("fleet.cde.range"),
      use: t("fleet.cde.use"),
    },
    {
      img: cddImg,
      code: "CDD-6T",
      name: t("fleet.cdd.name"),
      cap: "6 Ton",
      range: t("fleet.cdd.range"),
      use: t("fleet.cdd.use"),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageHeader
        eyebrow={t("fleet.eyebrow")}
        title={t("fleet.title")}
        description={t("fleet.description")}
      />
      <section className="container-pro py-20">
        <div className="space-y-px border border-border">
          {fleetList.map((v, i) => (
            <div
              key={v.code}
              className={`grid items-stretch border-b border-border last:border-b-0 lg:grid-cols-12 ${
                i % 2 === 1 ? "bg-surface" : "bg-background"
              }`}
            >
              <div className="lg:col-span-5">
                <img
                  src={v.img}
                  alt={v.name}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-72 w-full object-contain p-6 lg:h-full"
                />
              </div>
              <div className="border-t border-border p-8 lg:col-span-7 lg:border-l lg:border-t-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange">
                  {v.code}
                </div>
                <h3 className="mt-3 text-3xl font-bold tracking-tight text-navy">{v.name}</h3>
                <div className="mt-8 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
                  <Spec label={t("fleet.spec.capacity")} value={v.cap} />
                  <Spec label={t("fleet.spec.range")} value={v.range} />
                  <Spec label={t("fleet.spec.use")} value={v.use} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-background p-5">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">{label}</div>
      <div className="mt-2 text-sm font-semibold text-navy">{value}</div>
    </div>
  );
}