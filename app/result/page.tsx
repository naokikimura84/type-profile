import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { ResultPhoto } from "@/components/ResultPhoto";
import { ShareActions } from "@/components/ShareActions";
import {
  getProfileTemplate,
  renderProfileTemplate,
} from "@/lib/profileTemplates";
import {
  formatPsychosophy,
  getMbtiStack,
  getSocionicsProfile,
  type FunctionStackItem,
} from "@/lib/profileSystems";

type ResultSearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

type ResultPageProps = {
  searchParams: ResultSearchParams;
};

const detailLabels: Array<[string, string]> = [
  ["issue", "自分で思う課題"],
  ["impression", "他人から言われる印象"],
];

const sampleResult = {
  displayName: "サンプルユーザー",
  mbti: "ENTP",
  enneagram: "タイプ7",
  theme: "仕事",
  wing: "7w8",
  instinct: "ソーシャル優位",
  tritype: "378",
  socionics: "ILE(ENTp)",
  psychosophy: "VLEF",
  personalColor: "ブライトスプリング",
  faceType: "フレッシュ",
  bodyType: "ウェーブ",
};

function getParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
) {
  const value = params[key];
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function formatEnneagram(value: string) {
  return value.startsWith("タイプ") ? value : `タイプ${value}`;
}

function formatTritype(value: string) {
  if (!value) {
    return value;
  }

  return value.startsWith("△") ? value : `△${value}`;
}

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const params = await searchParams;
  const displayName = getParam(params, "displayName");
  const mbti = getParam(params, "mbti");
  const enneagram = getParam(params, "enneagram");
  const theme = getParam(params, "theme");
  const hasRequired = Boolean(displayName && mbti && enneagram && theme);

  const result = hasRequired
    ? {
        displayName,
        mbti,
        enneagram,
        theme,
        wing: getParam(params, "wing"),
        instinct: getParam(params, "instinct"),
        tritype: getParam(params, "tritype"),
        socionics: getParam(params, "socionics"),
        psychosophy: getParam(params, "psychosophy"),
        personalColor: getParam(params, "personalColor"),
        faceType: getParam(params, "faceType"),
        bodyType: getParam(params, "bodyType"),
      }
    : sampleResult;

  const enneagramLabel = formatEnneagram(result.enneagram);
  const tritypeLabel = formatTritype(result.tritype);
  const socionicsProfile = getSocionicsProfile(result.socionics);
  const psychosophyProfile = result.psychosophy
    ? formatPsychosophy(result.psychosophy)
    : null;
  const profileTemplate = getProfileTemplate(result.mbti);
  const templateContext = {
    displayName: result.displayName,
    enneagramType: enneagramLabel,
    personalityType: result.mbti,
    theme: result.theme,
  };

  const detailItems = detailLabels
    .map(([key, label]) => [label, getParam(params, key)] as const)
    .filter(([, value]) => value);
  const imageConsultingItems = [
    { label: "16パーソナルカラー診断", value: result.personalColor },
    { label: "顔タイプ診断", value: result.faceType },
    { label: "骨格タイプ診断", value: result.bodyType },
  ].filter((item) => item.value);

  const shareText = `『タイププロファイル』で自分の性格プロフィールカードを作りました。\n私のタイプは ${result.mbti}×エニアグラム${enneagramLabel}。あなたも作れます👇 #タイププロファイル`;

  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <section className="space-y-5">
        <p className="inline-flex rounded-card border border-border bg-surface px-3 py-1 text-xs font-semibold text-accent">
          RESULT
        </p>
        <div className="space-y-3">
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            プロフィールカードと簡易カルテ
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted">
            入力された体系だけを表示し、未入力の任意項目は結果から省きます。
          </p>
        </div>
      </section>

      {!hasRequired ? (
        <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-7 text-muted">
            これは結果ページの見本です。フォームから入力すると、実際の内容が反映されます。
          </p>
          <Link
            className="focus-ring tap-highlight inline-flex min-h-12 items-center justify-center rounded-card bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-sub"
            href="/create"
          >
            フォームへ進む →
          </Link>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <section
          aria-label="共有用プロフィールカード"
          className="rounded-card border border-border bg-surface p-4 shadow-card sm:p-6"
        >
          <div className="relative overflow-hidden rounded-card border border-border bg-background p-5 sm:p-6">
            <div className="absolute right-4 top-4 h-20 w-20 rounded-full border border-border bg-paper" />
            <div className="relative space-y-6">
              <ResultPhoto alt={`${result.displayName}のプロフィール写真`} />

              <div className="border-b border-border pb-5">
                <p className="text-xs font-semibold text-accent">
                  プロフィールカード
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight text-foreground">
                  {result.displayName}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {result.mbti} × エニアグラム{enneagramLabel}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Badge label="エニアグラム" value={enneagramLabel} />
                <Badge label="16Personalities" value={result.mbti} />
                {result.socionics ? (
                  <Badge
                    label="ソシオニクス"
                    value={socionicsProfile?.code ?? result.socionics}
                  />
                ) : null}
                {psychosophyProfile ? (
                  <Badge label="サイコソフィア" value={psychosophyProfile.label} />
                ) : null}
                {result.personalColor ? (
                  <Badge
                    label="16パーソナルカラー診断"
                    value={result.personalColor}
                  />
                ) : null}
                {result.faceType ? (
                  <Badge label="顔タイプ診断" value={result.faceType} />
                ) : null}
                {result.bodyType ? (
                  <Badge label="骨格タイプ診断" value={result.bodyType} />
                ) : null}
              </div>

              {detailItems.length ? (
                <dl className="grid gap-2 text-sm">
                  {detailItems.map(([label, value]) => (
                    <ProfileLine key={label} label={label} value={value} />
                  ))}
                </dl>
              ) : null}

              <div className="rounded-card bg-ink px-4 py-3 text-white">
                <p className="text-sm font-semibold">#タイププロファイル</p>
                <p className="mt-1 text-xs text-white/75">
                  入力した体系だけをまとめて見られるプロフィールカード
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="space-y-6">
          <ProfileSystems
            enneagram={{
              base: enneagramLabel,
              instinct: result.instinct,
              tritype: tritypeLabel,
              wing: result.wing,
            }}
            mbti={result.mbti}
            psychosophy={psychosophyProfile}
            rawPsychosophy={result.psychosophy}
            rawSocionics={result.socionics}
            imageConsultingItems={imageConsultingItems}
            socionicsProfile={socionicsProfile}
          />

          <Card className="space-y-5">
            <ResultSection
              title="強み"
              body={renderProfileTemplate(
                profileTemplate.strengths,
                templateContext,
              )}
            />
            <ResultSection
              title="詰まりやすい点"
              body={renderProfileTemplate(
                profileTemplate.stuckPoints,
                templateContext,
              )}
            />
            <ResultSection
              title="専門家判定で確認すべきポイント"
              body={renderProfileTemplate(
                profileTemplate.expertCheck,
                templateContext,
              )}
            />
          </Card>

          <Card className="space-y-4">
            <h2 className="text-base font-semibold text-foreground">
              共有と次の導線
            </h2>
            {hasRequired ? <ShareActions shareText={shareText} /> : <CtaPreview />}
          </Card>

          <Card>
            <p className="text-sm leading-7 text-muted">
              本ツールは性格タイプ理論にもとづく自己理解・対人理解の補助です。医学的・心理学的な診断ではなく、結果は確定的な判定ではありません。
            </p>
          </Card>
        </div>
      </div>
    </Container>
  );
}

type BadgeProps = {
  label: string;
  value: string;
};

function Badge({ label, value }: BadgeProps) {
  return (
    <div className="rounded-card border border-border bg-surface p-3 text-center">
      <p className="break-words text-[10px] font-semibold leading-4 text-muted">
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-semibold text-foreground">
        {value}
      </p>
    </div>
  );
}

type ProfileLineProps = {
  label: string;
  value: string;
};

function ProfileLine({ label, value }: ProfileLineProps) {
  return (
    <div className="rounded-card border border-border bg-surface px-3 py-2">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="font-semibold text-foreground">{value}</dd>
    </div>
  );
}

type ProfileSystemsProps = {
  enneagram: {
    base: string;
    instinct: string;
    tritype: string;
    wing: string;
  };
  mbti: string;
  psychosophy: ReturnType<typeof formatPsychosophy> | null;
  rawPsychosophy: string;
  rawSocionics: string;
  imageConsultingItems: FunctionStackItem[];
  socionicsProfile: ReturnType<typeof getSocionicsProfile>;
};

function ProfileSystems({
  enneagram,
  imageConsultingItems,
  mbti,
  psychosophy,
  rawPsychosophy,
  rawSocionics,
  socionicsProfile,
}: ProfileSystemsProps) {
  const mbtiStack = getMbtiStack(mbti);

  return (
    <Card className="space-y-5">
      <div>
        <p className="text-xs font-semibold text-accent">プロフィール体系</p>
        <h2 className="mt-2 text-xl font-semibold text-foreground">
          プロフィール体系
        </h2>
      </div>

      <SystemBlock title="エニアグラム">
        <StackGrid
          items={[
            { label: "エニアグラム", value: enneagram.base },
            { label: "ウィング", value: enneagram.wing || "未入力" },
            { label: "生得本能", value: enneagram.instinct || "未入力" },
            { label: "トライタイプ", value: enneagram.tritype || "未入力" },
          ]}
        />
      </SystemBlock>

      <SystemBlock title="16Personalities" value={mbti}>
        <div className="rounded-card border border-border bg-background p-3 text-sm leading-7 text-muted">
          最初のベースは16Personalitiesの4文字タイプです。下では同じ4文字を、16タイプ（心理機能）のスタックとして展開します。
        </div>
      </SystemBlock>

      <SystemBlock title="16タイプ（心理機能）" value={mbti}>
        <MbtiStack items={mbtiStack} />
      </SystemBlock>

      {socionicsProfile || rawSocionics ? (
        <SystemBlock
          title="ソシオニクス"
          value={socionicsProfile?.label ?? rawSocionics}
        >
          {socionicsProfile ? (
            <SocionicsStack items={socionicsProfile.stack} />
          ) : (
            <p className="text-sm leading-7 text-muted">
              入力値は表示しています。対応表にない表記のため、スタックは未表示です。
            </p>
          )}
        </SystemBlock>
      ) : null}

      {psychosophy || rawPsychosophy ? (
        <SystemBlock
          title="サイコソフィア"
          value={psychosophy?.label ?? rawPsychosophy}
        >
          {psychosophy?.positions.length ? (
            <StackGrid items={psychosophy.positions} />
          ) : (
            <p className="text-sm leading-7 text-muted">
              入力値は表示しています。`VLEF` のような4文字表記なら順位を展開できます。
            </p>
          )}
        </SystemBlock>
      ) : null}

      {imageConsultingItems.length ? (
        <SystemBlock title="イメージコンサルティング">
          <StackGrid items={imageConsultingItems} />
        </SystemBlock>
      ) : null}
    </Card>
  );
}

type SystemBlockProps = {
  children?: ReactNode;
  title: string;
  value?: string;
};

function SystemBlock({ children, title, value }: SystemBlockProps) {
  return (
    <section className="space-y-3 border-b border-border pb-5 last:border-0 last:pb-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        {value ? (
          <p className="break-words text-sm font-semibold text-sub">{value}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

type StackGridProps = {
  items: FunctionStackItem[];
};

function StackGrid({ items }: StackGridProps) {
  if (!items.length) {
    return null;
  }

  return (
    <dl className="grid grid-cols-2 gap-2">
      {items.map((item) => (
        <StackItem item={item} key={item.label} />
      ))}
    </dl>
  );
}

type SocionicsStackProps = {
  items: FunctionStackItem[];
};

type MbtiStackProps = {
  items: FunctionStackItem[];
};

function MbtiStack({ items }: MbtiStackProps) {
  const orderedItems = [
    items[0],
    items[4],
    items[1],
    items[5],
    items[2],
    items[6],
    items[3],
    items[7],
  ].filter(Boolean);

  return (
    <dl className="grid grid-cols-2 gap-2">
      {orderedItems.map((item) => (
        <StackItem item={item} key={item.label} />
      ))}
    </dl>
  );
}

function SocionicsStack({ items }: SocionicsStackProps) {
  const orderedItems = [
    items[0],
    items[1],
    items[3],
    items[2],
    items[5],
    items[4],
    items[6],
    items[7],
  ].filter(Boolean);

  return (
    <dl className="grid grid-cols-2 gap-2">
      {orderedItems.map((item) => (
        <StackItem item={item} key={item.label} />
      ))}
    </dl>
  );
}

type StackItemProps = {
  item: FunctionStackItem;
};

function StackItem({ item }: StackItemProps) {
  return (
    <div className="rounded-card border border-border bg-background px-3 py-2">
      <dt className="text-[11px] font-semibold text-muted">{item.label}</dt>
      <dd className="mt-1 text-sm font-semibold text-foreground">
        {item.value}
      </dd>
    </div>
  );
}

type ResultSectionProps = {
  body: string;
  title: string;
};

function ResultSection({ body, title }: ResultSectionProps) {
  return (
    <section className="border-b border-border pb-5 last:border-0 last:pb-0">
      <h2 className="text-base font-semibold text-foreground">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-muted">{body}</p>
    </section>
  );
}

function CtaPreview() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-card border border-dashed border-border bg-background px-4 py-3 text-sm text-muted">
        Xシェア
      </div>
      <div className="rounded-card border border-dashed border-border bg-background px-4 py-3 text-sm text-muted">
        LINE登録
      </div>
      <div className="rounded-card border border-dashed border-border bg-background px-4 py-3 text-sm text-muted">
        セッションLP
      </div>
    </div>
  );
}
