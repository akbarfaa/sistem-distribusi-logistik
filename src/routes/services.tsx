import { createFileRoute } from "@tanstack/react-router";
import { Package, Truck, Users, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageHeader } from "@/components/site/PageHeader";
import { useLanguage } from "@/lib/LanguageContext";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — GM TRANS Logistics" },
      { name: "description", content: "Logistics & distribution, dedicated fleet, and moving services across Java & Bali." },
      { property: "og:title", content: "GM TRANS Services" },
      { property: "og:description", content: "Logistics, dedicated fleet, and moving services across Java & Bali." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useLanguage();

  const servicesList = [
    {
      icon: Package,
      code: "SVC-01",
      name: t("services.svc1.name"),
      summary: t("services.svc1.summary"),
      points: [
        t("services.svc1.pt1"),
        t("services.svc1.pt2"),
        t("services.svc1.pt3"),
        t("services.svc1.pt4"),
      ],
    },
    {
      icon: Truck,
      code: "SVC-02",
      name: t("services.svc2.name"),
      summary: t("services.svc2.summary"),
      points: [
        t("services.svc2.pt1"),
        t("services.svc2.pt2"),
        t("services.svc2.pt3"),
        t("services.svc2.pt4"),
      ],
    },
    {
      icon: Users,
      code: "SVC-03",
      name: t("services.svc3.name"),
      summary: t("services.svc3.summary"),
      points: [
        t("services.svc3.pt1"),
        t("services.svc3.pt2"),
        t("services.svc3.pt3"),
        t("services.svc3.pt4"),
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageHeader
        eyebrow={t("services.eyebrow")}
        title={t("services.title")}
        description={t("services.description")}
      />
      <section className="container-pro py-20">
        <div className="grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-3">
          {servicesList.map((s) => (
            <div key={s.code} className="bg-background p-8">
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center bg-navy text-primary-foreground">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
                  {s.code}
                </div>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-navy">
                {s.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{s.summary}</p>
              <ul className="mt-6 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-navy">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}