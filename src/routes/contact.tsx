import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageHeader } from "@/components/site/PageHeader";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — GM TRANS" },
      { name: "description", content: "Request a quote or speak with the GM TRANS operations team." },
      { property: "og:title", content: "Contact GM TRANS" },
      { property: "og:description", content: "Request a quote or speak with operations." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  const contactInfo = [
    { icon: MapPin, t: t("contact.info.office"), d: "Jakarta, Indonesia" },
    { icon: Phone, t: t("contact.info.ops"), d: "+62 21 0000 0000" },
    { icon: Mail, t: t("contact.info.email"), d: "ops@gmtrans.id" },
    { icon: Clock, t: t("contact.info.hours"), d: t("contact.info.hours.detail") },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageHeader
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        description={t("contact.description")}
      />
      <section className="container-pro grid gap-12 py-20 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="space-y-6">
            {contactInfo.map((c) => (
              <div key={c.t} className="flex items-start gap-4 border-b border-border pb-6 last:border-0">
                <div className="grid h-10 w-10 shrink-0 place-items-center bg-navy text-primary-foreground">
                  <c.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">{c.t}</div>
                  <div className="mt-1 text-sm font-semibold text-navy">{c.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="space-y-5 border border-border bg-surface p-8 lg:col-span-3"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange">
            {t("contact.form.eyebrow")}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t("contact.form.company")} />
            <Field label={t("contact.form.person")} />
            <Field label={t("contact.form.email")} type="email" />
            <Field label={t("contact.form.phone")} type="tel" />
            <Field label={t("contact.form.pickup")} />
            <Field label={t("contact.form.dest")} />
          </div>
          <div>
            <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
              {t("contact.form.details")}
            </label>
            <textarea
              rows={4}
              className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm text-navy outline-none focus:border-orange"
              placeholder={t("contact.form.placeholder")}
            />
          </div>
          <button
            type="submit"
            className="bg-orange px-6 py-3 text-sm font-semibold uppercase tracking-wider text-accent-foreground transition-all hover:bg-orange/90"
          >
            {t("contact.form.submit")}
          </button>
          {submitted ? (
            <div className="border border-success/30 bg-success/10 px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-success">
              {t("contact.form.success")}
            </div>
          ) : null}
        </form>
      </section>
      <SiteFooter />
    </div>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">{label}</label>
      <input
        type={type}
        className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm text-navy outline-none focus:border-orange"
      />
    </div>
  );
}