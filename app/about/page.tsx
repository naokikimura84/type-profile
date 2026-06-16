import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <PageHeader
        eyebrow="ABOUT"
        title="このサービスについて"
        description="タイプ情報を自己理解と対人理解の補助として扱うための説明ページです。"
      />
      <Card>
        <div className="space-y-4 text-sm leading-7 text-muted">
          <p>
            本ツールは性格タイプ理論にもとづく自己理解・対人理解の補助です。医学的・心理学的な診断ではなく、結果は確定的な判定ではありません。
          </p>
          <p>
            より詳細な見立ては個別セッションで扱います。本サービスは16タイプ・エニアグラム・ソシオニクス・サイコソフィアを統合して整理することを目的としています。
          </p>
          <p>
            初期版では、入力内容をサーバーに保存しません。本名・メールアドレス・電話番号など、個人を特定できる情報は入力しないでください。
          </p>
        </div>
      </Card>
    </Container>
  );
}
