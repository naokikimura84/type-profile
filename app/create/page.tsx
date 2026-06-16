import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { CreateForm } from "@/components/CreateForm";
import { personalityTypeOptions } from "@/lib/formOptions";

const steps = [
  "必須4項目",
  "任意詳細",
  "結果カード",
];

type CreateSearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

type CreatePageProps = {
  searchParams: CreateSearchParams;
};

function getParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
) {
  const value = params[key];
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function CreatePage({ searchParams }: CreatePageProps) {
  const params = await searchParams;
  const initialMbti = getParam(params, "mbti");
  const selectedType = personalityTypeOptions.includes(initialMbti)
    ? initialMbti
    : "";

  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <section className="space-y-5">
        <p className="inline-flex rounded-card border border-border bg-surface px-3 py-1 text-xs font-semibold text-accent">
          CREATE
        </p>
        <div className="space-y-3">
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            4つの入力から、プロフィールカードを作ります。
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted">
            初期版では、入力の負担を軽くするために必須項目を最小限にしています。詳しい情報は必要なときだけ追加できます。
          </p>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-2">
        {steps.map((step, index) => (
          <Card key={step} className="p-3 text-center sm:p-4">
            <p className="text-xs font-semibold text-accent">
              {index + 1}
            </p>
            <h2 className="mt-1 text-sm font-semibold text-foreground">
              {step}
            </h2>
          </Card>
        ))}
      </section>

      <div id="profile-form">
        <CreateForm initialMbti={selectedType} />
      </div>
    </Container>
  );
}
