import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  PackageSearch,
  MapPinned,
  CalendarClock,
  Truck,
  UserSquare2,
  Wrench,
  BarChart3,
  Settings,
  Search,
  Bell,
  ChevronRight,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

type NavItem = { to: string; label: string; icon: any; exact?: boolean };

export function ErpShell() {
  const { language, setLanguage, t } = useLanguage();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const segments = pathname.split("/").filter(Boolean);

  const nav: { group: string; items: NavItem[] }[] = [
    { group: t("erp.group.overview"), items: [{ to: "/erp", label: t("erp.nav.dashboard"), icon: LayoutDashboard, exact: true }] },
    {
      group: t("erp.group.ops"),
      items: [
        { to: "/erp/shipments", label: t("erp.nav.shipments"), icon: PackageSearch },
        { to: "/erp/tracking", label: t("erp.nav.tracking"), icon: MapPinned },
        { to: "/erp/schedule", label: t("erp.nav.schedule"), icon: CalendarClock },
      ],
    },
    {
      group: t("erp.group.fleet"),
      items: [
        { to: "/erp/fleet", label: t("erp.nav.vehicles"), icon: Truck },
        { to: "/erp/drivers", label: t("erp.nav.drivers"), icon: UserSquare2 },
        { to: "/erp/maintenance", label: t("erp.nav.maintenance"), icon: Wrench },
      ],
    },
    { group: t("erp.group.insights"), items: [{ to: "/erp/reports", label: t("erp.nav.reports"), icon: BarChart3 }] },
    { group: t("erp.group.system"), items: [{ to: "/erp/settings", label: t("erp.nav.settings"), icon: Settings }] },
  ];

  return (
    <div className="flex min-h-screen bg-surface">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-5">
          <div className="grid h-8 w-8 place-items-center bg-orange">
            <Truck className="h-4 w-4 text-accent-foreground" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight">GM TRANS</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-sidebar-foreground/55">
              ERP · v2026.06
            </div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-5">
          {nav.map((group) => (
            <div key={group.group} className="mb-5">
              <div className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sidebar-foreground/45">
                {group.group}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.exact ?? false }}
                    activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-orange" }}
                    inactiveProps={{ className: "text-sidebar-foreground/75 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground border-l-2 border-transparent" }}
                    className="flex items-center gap-3 px-3 py-2 text-[13px] font-medium transition-colors"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center bg-sidebar-accent font-mono text-[11px] font-semibold">
              AD
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">Admin Operations</div>
              <div className="truncate font-mono text-[10px] uppercase tracking-wider text-sidebar-foreground/55">
                admin@gmtrans.id
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background px-6">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
            <Link to="/erp" className="hover:text-navy">ERP</Link>
            {segments.slice(1).map((s, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                <ChevronRight className="h-3 w-3" />
                <span className="text-navy">{s}</span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 border border-border bg-surface px-3 py-2 md:flex">
              <Search className="h-3.5 w-3.5 text-steel" />
              <input placeholder={t("erp.search")} className="w-72 bg-transparent text-sm outline-none placeholder:text-steel/60" />
              <kbd className="font-mono text-[10px] text-steel">⌘K</kbd>
            </div>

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

            <button className="relative grid h-9 w-9 place-items-center border border-border text-navy hover:bg-surface">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-orange" />
            </button>
            <Link to="/" className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-navy hover:bg-surface">
              {t("erp.exit")}
            </Link>
          </div>
        </header>
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}