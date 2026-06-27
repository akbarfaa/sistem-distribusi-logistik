export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-navy text-primary-foreground">
      <div className="absolute inset-0 bg-grid opacity-25" />
      <div className="container-pro relative py-20">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-orange">
          {eyebrow}
        </div>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/70">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}