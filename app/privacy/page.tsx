import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export default function PrivacyPage() {
  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <PageHeader
        eyebrow="PRIVACY"
        title="プライバシーポリシー"
        description="初期版で扱うデータの範囲と保存しない情報を掲載するページです。"
      />
      <Card>
        <div className="space-y-4 text-sm leading-7 text-muted">
          <p>プライバシーポリシー本文の配置予定地です。</p>
          <p>サーバー保存しない方針、アクセス解析の可能性、外部リンクの扱いを整理します。</p>
        </div>
      </Card>
    </Container>
  );
}
