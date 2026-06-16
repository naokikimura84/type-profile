import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export default function TermsPage() {
  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <PageHeader
        eyebrow="TERMS"
        title="利用規約"
        description="初期版の利用条件、禁止事項、免責を掲載するページです。"
      />
      <Card>
        <div className="space-y-4 text-sm leading-7 text-muted">
          <p>規約本文の配置予定地です。</p>
          <p>目的、禁止事項、免責、変更停止、知的財産権、問い合わせ先を整理します。</p>
        </div>
      </Card>
    </Container>
  );
}
