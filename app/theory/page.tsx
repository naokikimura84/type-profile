import Link from "next/link";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";

const theoryItems = [
  {
    href: "/theory/enneagram",
    icon: "fa-circle-nodes",
    title: "エニアグラム",
  },
  {
    href: "/theory/16-types",
    icon: "fa-layer-group",
    title: "16タイプ",
  },
  {
    href: "/theory/socionics",
    icon: "fa-diagram-project",
    title: "ソシオニクス",
  },
  {
    href: "/theory/psychosophy",
    icon: "fa-gem",
    title: "サイコソフィア",
  },
];

export default function TheoryIndexPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <section className="space-y-4">
        <p className="inline-flex items-center gap-2 rounded-card border border-border bg-surface px-3 py-1 text-xs font-semibold text-accent">
          <i aria-hidden="true" className="fa-solid fa-book-open" />
          タイプ論
        </p>
        <div className="space-y-3">
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            タイプ論の一覧
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted">
            プロフィールカードで扱う4つの体系をここにまとめます。
          </p>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {theoryItems.map((item) => (
          <Link className="focus-ring tap-highlight rounded-card" href={item.href} key={item.href}>
            <Card className="h-full space-y-3 p-4 transition hover:border-accent">
              <div className="flex h-10 w-10 items-center justify-center rounded-card border border-border bg-background text-accent">
                <i aria-hidden="true" className={`fa-solid ${item.icon}`} />
              </div>
              <h2 className="text-base font-semibold text-foreground">
                {item.title}
              </h2>
            </Card>
          </Link>
        ))}
      </section>
    </Container>
  );
}
