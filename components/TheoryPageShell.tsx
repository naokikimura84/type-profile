import Link from "next/link";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";

type TheoryPageShellProps = {
  description: string;
  icon: string;
  title: string;
};

export function TheoryPageShell({
  description,
  icon,
  title,
}: TheoryPageShellProps) {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <section className="space-y-5">
        <p className="inline-flex items-center gap-2 rounded-card border border-border bg-surface px-3 py-1 text-xs font-semibold text-accent">
          <i aria-hidden="true" className="fa-solid fa-book-open" />
          タイプ論
        </p>
        <div className="space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-card border border-border bg-surface text-accent shadow-card">
            <i aria-hidden="true" className={`fa-solid ${icon}`} />
          </div>
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted">
            {description}
          </p>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-[1fr_320px]">
        <Card className="space-y-4">
          <h2 className="text-base font-semibold text-foreground">
            説明コンテンツ
          </h2>
          <p className="text-sm leading-7 text-muted">
            このページには、後ほど各タイプ論の基本説明、プロフィールカードでの使い方、注意点を追加します。
          </p>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-base font-semibold text-foreground">
            プロフィール作成
          </h2>
          <p className="text-sm leading-7 text-muted">
            タイプ論の入力は、プロフィールカード作成画面から行えます。
          </p>
          <Link
            className="focus-ring tap-highlight inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-card bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-sub"
            href="/create"
          >
            <i aria-hidden="true" className="fa-solid fa-pen-nib" />
            作成画面へ
          </Link>
        </Card>
      </div>
    </Container>
  );
}
