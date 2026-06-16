import Link from "next/link";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { HomeTypeStarter } from "@/components/HomeTypeStarter";

const profileSystems = [
  {
    icon: "fa-user-check",
    title: "16Personalitiesタイプ",
    body: "最初の入口として使います。",
  },
  {
    icon: "fa-layer-group",
    title: "16タイプ（心理機能）",
    body: "主機能からシャドウファンクションまで展開します。",
  },
  {
    icon: "fa-circle-nodes",
    title: "エニアグラム",
    body: "基本タイプ、ウィング、生得本能、トライタイプを整理します。",
  },
  {
    icon: "fa-diagram-project",
    title: "ソシオニクス",
    body: "3文字表記と4文字表記を併記し、心理機能の配置を表示します。",
  },
  {
    icon: "fa-gem",
    title: "サイコソフィア",
    body: "4文字表記から順位を見える形にします。",
  },
];

export default function HomePage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <section className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-center">
        <div className="space-y-5">
          <p className="inline-flex rounded-card border border-border bg-surface px-3 py-1 text-xs font-semibold text-accent">
            タイププロファイル
          </p>
          <div className="space-y-3">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              まずは、16Personalitiesタイプから。
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
              ひとつ選ぶと、表示名・エニアグラム・知りたいテーマの入力へ進みます。
            </p>
          </div>
          <Link
            className="focus-ring tap-highlight inline-flex items-center gap-2 rounded-card border border-border bg-surface px-4 py-3 text-sm font-semibold text-sub transition hover:border-accent hover:text-foreground"
            href="/result"
          >
            <i aria-hidden="true" className="fa-solid fa-id-card" />
            結果見本を見る
          </Link>
        </div>

        <HomeTypeStarter />
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-accent">プロフィール体系</p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              表示するプロフィール体系
            </h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {profileSystems.map((item) => (
            <Card key={item.title} className="space-y-3 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-card border border-border bg-background text-accent">
                <i aria-hidden="true" className={`fa-solid ${item.icon}`} />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-xs leading-6 text-muted">{item.body}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </Container>
  );
}
