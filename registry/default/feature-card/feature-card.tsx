export type FeatureCardProps = {
  eyebrow?: string;
  title: string;
  description: string;
  href?: string;
};

export function FeatureCard({
  eyebrow = "Featured",
  title,
  description,
  href = "#",
}: FeatureCardProps) {
  return (
    <a
      href={href}
      className="group block rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="text-xs font-semibold tracking-[0.16em] text-muted-foreground">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
        Explore feature <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}
