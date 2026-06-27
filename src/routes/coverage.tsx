import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageHeader } from "@/components/site/PageHeader";
import { MapPin } from "lucide-react";
import { useState, useEffect, lazy, Suspense } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import jakartaHubImg from "@/assets/hub-jakarta.png";
import surabayaHubImg from "@/assets/hub-surabaya.png";
import denpasarHubImg from "@/assets/hub-denpasar.png";
import genericWarehouseImg from "@/assets/warehouse.jpg";

const LazyCoverageMap = lazy(() => import("@/components/site/CoverageMap"));

export const Route = createFileRoute("/coverage")({
  head: () => ({
    meta: [
      { title: "Coverage — GM TRANS Network" },
      { name: "description", content: "Logistics coverage across Jakarta, West Java, Central Java, East Java, and Bali." },
      { property: "og:title", content: "GM TRANS Coverage" },
      { property: "og:description", content: "Java & Bali logistics network." },
    ],
  }),
  component: CoveragePage,
});

function CoveragePage() {
  const { t } = useLanguage();
  const [activeHub, setActiveHub] = useState<any>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const hubsList = [
    {
      city: "Jakarta",
      code: "CGK",
      coords: [-6.2088, 106.8456] as [number, number],
      role: t("coverage.role.hq"),
      name: t("coverage.hub.cgk.name"),
      address: t("coverage.hub.cgk.addr"),
      image: jakartaHubImg,
    },
    {
      city: "Bandung",
      code: "BDO",
      coords: [-6.9175, 107.6191] as [number, number],
      role: t("coverage.role.wjava"),
      name: t("coverage.hub.bdo.name"),
      address: t("coverage.hub.bdo.addr"),
      image: genericWarehouseImg,
    },
    {
      city: "Semarang",
      code: "SRG",
      coords: [-6.9667, 110.4167] as [number, number],
      role: t("coverage.role.cjava.hub"),
      name: t("coverage.hub.srg.name"),
      address: t("coverage.hub.srg.addr"),
      image: genericWarehouseImg,
    },
    {
      city: "Yogyakarta",
      code: "JOG",
      coords: [-7.7956, 110.3695] as [number, number],
      role: t("coverage.role.cjava"),
      name: t("coverage.hub.jog.name"),
      address: t("coverage.hub.jog.addr"),
      image: genericWarehouseImg,
    },
    {
      city: "Surabaya",
      code: "SUB",
      coords: [-7.2575, 112.7521] as [number, number],
      role: t("coverage.role.ejava"),
      name: t("coverage.hub.sub.name"),
      address: t("coverage.hub.sub.addr"),
      image: surabayaHubImg,
    },
    {
      city: "Denpasar",
      code: "DPS",
      coords: [-8.6705, 115.2126] as [number, number],
      role: t("coverage.role.bali"),
      name: t("coverage.hub.dps.name"),
      address: t("coverage.hub.dps.addr"),
      image: denpasarHubImg,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageHeader
        eyebrow={t("coverage.eyebrow")}
        title={t("coverage.title")}
        description={t("coverage.description")}
      />
      <section className="container-pro py-16">
        <div className="relative aspect-[16/9] w-full overflow-hidden border border-border bg-navy min-h-[350px] sm:min-h-[450px]">
          {isMounted ? (
            <Suspense
              fallback={
                <div className="absolute inset-0 bg-navy flex items-center justify-center font-mono text-steel text-xs uppercase tracking-wider animate-pulse">
                  Loading Map Network…
                </div>
              }
            >
              <LazyCoverageMap
                hubsList={hubsList}
                activeHub={activeHub}
                setActiveHub={setActiveHub}
              />
            </Suspense>
          ) : (
            <div className="absolute inset-0 bg-navy flex items-center justify-center font-mono text-steel text-xs uppercase tracking-wider animate-pulse">
              Loading Map Network…
            </div>
          )}
        </div>
        <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {hubsList.map((h) => (
            <button
              key={h.code}
              className="bg-background p-5 text-left transition-colors hover:bg-surface cursor-pointer focus:outline-none"
              onClick={() => setActiveHub(activeHub?.code === h.code ? null : h)}
            >
              <div className="flex items-center justify-between">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange">
                  {h.code}
                </div>
                <MapPin
                  className={`h-4 w-4 transition-colors ${
                    activeHub?.code === h.code ? "text-orange animate-bounce" : "text-steel"
                  }`}
                />
              </div>
              <div className="mt-3 text-base font-semibold text-navy">{h.city}</div>
              <div className="mt-1 text-xs text-steel">{h.role}</div>
            </button>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}