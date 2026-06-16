type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-accent">{eyebrow}</p>
      <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      <p className="max-w-2xl text-base leading-8 text-muted">{description}</p>
    </div>
  );
}
