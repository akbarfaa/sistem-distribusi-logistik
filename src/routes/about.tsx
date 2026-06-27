import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageHeader } from "@/components/site/PageHeader";
import { ShieldCheck, Scale, Activity } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — PT Manik Putra Sinergi (GM TRANS)" },
      { name: "description", content: "Inland logistics, distribution, and dedicated fleet partner across Java & Bali." },
      { property: "og:title", content: "About GM TRANS" },
      { property: "og:description", content: "Inland logistics, distribution, and dedicated fleet partner." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLanguage();

  const values = [
    { icon: ShieldCheck, t: t("about.values.trust.title"), d: t("about.values.trust.desc") },
    { icon: Scale, t: t("about.values.integrity.title"), d: t("about.values.integrity.desc") },
    { icon: Activity, t: t("about.values.ops.title"), d: t("about.values.ops.desc") },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageHeader
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        description={t("about.description")}
      />
      <section className="container-pro grid gap-16 py-20 lg:grid-cols-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange">
            {t("about.mandate.eyebrow")}
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy">
            {t("about.mandate.title")}
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-steel">
            <p>
              {t("about.mandate.body1")}
            </p>
            <p>
              {t("about.mandate.body2")}
            </p>
          </div>
        </div>
        <div className="grid gap-px border border-border bg-border">
          {values.map((v) => (
            <div key={v.t} className="bg-background p-7">
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center bg-navy text-primary-foreground">
                  <v.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-base font-semibold text-navy">{v.t}</div>
                  <div className="mt-1.5 text-sm text-steel">{v.d}</div>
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