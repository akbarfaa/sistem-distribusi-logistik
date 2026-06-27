import { Link } from "@tanstack/react-router";
import { Truck } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();

  const nav = [
    { to: "/", label: t("nav.home") },
    { to: "/services", label: t("nav.services") },
    { to: "/fleet", label: t("nav.fleet") },
    { to: "/coverage", label: t("nav.coverage") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container-pro flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center bg-navy text-primary-foreground">
            <Truck className="h-4 w-4" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="text-[15px] font-bold tracking-tight text-navy">GM TRANS</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
              PT Manik Putra Sinergi
            </div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-navy bg-secondary" }}
              inactiveProps={{ className: "text-steel hover:text-navy" }}
              className="px-3 py-2 text-[13px] font-medium tracking-wide transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="flex items-center border border-border bg-background px-1 py-1 font-mono text-[10px] uppercase tracking-wider">
            <button
              onClick={() => setLanguage("en")}
              className={`px-2 py-0.5 transition-colors cursor-pointer ${
                language === "en"
                  ? "bg-navy text-primary-foreground font-semibold"
                  : "text-steel hover:text-navy"
              }`}
            >
              EN
            </button>
            <span className="text-border px-0.5">|</span>
            <button
              onClick={() => setLanguage("id")}
              className={`px-2 py-0.5 transition-colors cursor-pointer ${
                language === "id"
                  ? "bg-navy text-primary-foreground font-semibold"
                  : "text-steel hover:text-navy"
              }`}
            >
              ID
            </button>
          </div>

          <Link
            to="/track"
            className="hidden border border-border px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-navy transition-colors hover:bg-secondary sm:inline-block"
          >
            {t("nav.track")}
          </Link>
          <Link
            to="/erp"
            className="bg-orange px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-accent-foreground transition-all hover:bg-orange/90"
          >
            {t("nav.erpLogin")}
          </Link>
        </div>
      </div>
    </header>
  );
}