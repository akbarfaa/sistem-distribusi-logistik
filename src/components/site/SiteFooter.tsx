import { Link } from "@tanstack/react-router";
import { Truck, MapPin, Phone, Mail } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-navy-light/40 bg-navy text-primary-foreground">
      <div className="container-pro grid gap-10 py-14 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center bg-orange">
              <Truck className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-[15px] font-bold tracking-tight">GM TRANS</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-foreground/60">
                PT Manik Putra Sinergi
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            {t("footer.tagline")}
          </p>
        </div>
        <FooterCol
          title={t("footer.platform")}
          items={[
            { label: t("nav.services"), to: "/services" },
            { label: t("nav.fleet"), to: "/fleet" },
            { label: t("nav.coverage"), to: "/coverage" },
            { label: t("nav.trackShipment"), to: "/track" },
          ]}
        />
        <FooterCol
          title={t("footer.company")}
          items={[
            { label: t("nav.about"), to: "/about" },
            { label: t("nav.contact"), to: "/contact" },
            { label: t("nav.erpLogin"), to: "/erp" },
            { label: t("nav.driverConsole"), to: "/driver" },
          ]}
        />
        <div className="space-y-3 text-sm text-primary-foreground/75">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/50">
            {t("footer.office")}
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            <span>Jakarta, Indonesia</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            <span className="font-mono">+62 21 0000 0000</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            <span>ops@gmtrans.id</span>
          </div>
        </div>
      </div>
      <div className="border-t border-navy-light/40">
        <div className="container-pro flex flex-col items-start justify-between gap-2 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} {t("footer.rights")}</div>
          <div className="font-mono uppercase tracking-[0.2em]">{t("footer.iso")}</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/50">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.to}>
            <Link
              to={i.to}
              className="text-sm text-primary-foreground/80 transition-colors hover:text-orange"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}