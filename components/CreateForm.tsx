"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/Card";
import {
  bodyTypeOptions,
  enneagramOptions,
  faceTypeOptions,
  instinctOptions,
  personalColorOptions,
  personalityTypeOptions,
  themeOptions,
  wingOptions,
} from "@/lib/formOptions";

type RequiredField = "displayName" | "mbti" | "enneagram" | "theme";

type FormState = {
  displayName: string;
  mbti: string;
  enneagram: string;
  theme: string;
  wing: string;
  instinct: string;
  tritype: string;
  socionics: string;
  psychosophy: string;
  personalColor: string;
  faceType: string;
  bodyType: string;
  issue: string;
  impression: string;
};

const initialState: FormState = {
  displayName: "",
  mbti: "",
  enneagram: "",
  theme: "",
  wing: "",
  instinct: "",
  tritype: "",
  socionics: "",
  psychosophy: "",
  personalColor: "",
  faceType: "",
  bodyType: "",
  issue: "",
  impression: "",
};

const requiredLabels: Record<RequiredField, string> = {
  displayName: "表示名",
  mbti: "16Personalitiesタイプ",
  enneagram: "エニアグラム基本タイプ",
  theme: "今知りたいテーマ",
};

function getError(value: string, label: string) {
  return value.trim() ? "" : `${label}を入力してください。`;
}

type CreateFormProps = {
  initialMbti?: string;
};

export function CreateForm({ initialMbti = "" }: CreateFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    ...initialState,
    mbti: personalityTypeOptions.includes(initialMbti) ? initialMbti : "",
  });
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoError, setPhotoError] = useState("");

  const errors = useMemo(
    () => ({
      displayName: getError(form.displayName, requiredLabels.displayName),
      mbti: getError(form.mbti, requiredLabels.mbti),
      enneagram: getError(form.enneagram, requiredLabels.enneagram),
      theme: getError(form.theme, requiredLabels.theme),
    }),
    [form.displayName, form.enneagram, form.mbti, form.theme],
  );

  const isRequiredComplete = Object.values(errors).every((error) => !error);

  function updateField(name: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      setPhotoPreview("");
      setPhotoError("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setPhotoPreview("");
      setPhotoError("画像ファイルを選択してください。");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPhotoPreview("");
      setPhotoError("写真は2MB以下の画像を選択してください。");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        setPhotoPreview(result);
        setPhotoError("");
      }
    };
    reader.onerror = () => {
      setPhotoPreview("");
      setPhotoError("写真を読み込めませんでした。");
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isRequiredComplete) {
      return;
    }

    const params = new URLSearchParams();
    Object.entries(form).forEach(([key, value]) => {
      const trimmed = value.trim();
      if (trimmed) {
        params.set(key, trimmed);
      }
    });

    if (photoPreview) {
      window.sessionStorage.setItem("type-profile-photo", photoPreview);
      params.set("photo", "1");
    } else {
      window.sessionStorage.removeItem("type-profile-photo");
    }

    router.push(`/result?${params.toString()}`);
  }

  return (
    <form
      className="grid gap-6 lg:grid-cols-[1fr_320px]"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="space-y-6">
        <Card className="space-y-5">
          <SectionTitle
            eyebrow="REQUIRED"
            title="必須項目"
            body="初期版では離脱を防ぐため、必須入力を4つだけに絞ります。"
          />
          <div className="rounded-card border border-border bg-background p-4 text-sm leading-7 text-muted">
            ※入力内容はサーバーに保存されません。結果表示のため、お使いのブラウザ内で一時的に扱うだけです。本名・メールアドレス・電話番号など個人を特定できる情報は入力しないでください。表示名はニックネームで構いません。
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              error={errors.displayName}
              id="displayName"
              label="表示名"
              maxLength={30}
              onChange={(value) => updateField("displayName", value)}
              placeholder="例: みなと"
              value={form.displayName}
            />
            <SelectField
              error={errors.mbti}
              id="mbti"
              label="16Personalitiesタイプ"
              onChange={(value) => updateField("mbti", value)}
              options={personalityTypeOptions}
              placeholder="選択してください"
              value={form.mbti}
            />
            <SelectField
              error={errors.enneagram}
              id="enneagram"
              label="エニアグラム基本タイプ"
              onChange={(value) => updateField("enneagram", value)}
              options={enneagramOptions}
              placeholder="タイプ1〜9から選択"
              value={form.enneagram}
            />
            <SelectField
              error={errors.theme}
              id="theme"
              label="今知りたいテーマ"
              onChange={(value) => updateField("theme", value)}
              options={themeOptions}
              placeholder="テーマを選択"
              value={form.theme}
            />
          </div>
          <div className="rounded-card border border-border bg-background p-4 text-sm leading-7 text-muted">
            ここでは入口として16Personalitiesの4文字タイプを選び、結果ページではその内側にある16タイプ（心理機能）として展開します。
          </div>
        </Card>

        <Card className="space-y-5">
          <SectionTitle
            eyebrow="PHOTO"
            title="写真（任意）"
            body="プロフィールカードに写真を入れられます。写真はサーバーに保存せず、このブラウザ内で一時的に扱います。"
          />
          <div className="grid gap-4 sm:grid-cols-[160px_1fr] sm:items-center">
            <div className="overflow-hidden rounded-card border border-border bg-background">
              {photoPreview ? (
                <img
                  alt="プロフィールカード用写真のプレビュー"
                  className="h-44 w-full object-cover sm:h-40"
                  src={photoPreview}
                />
              ) : (
                <div className="flex h-44 items-center justify-center px-4 text-center text-sm text-muted sm:h-40">
                  写真プレビュー
                </div>
              )}
            </div>
            <div className="space-y-3">
              <input
                accept="image/*"
                className="focus-ring block w-full rounded-card border border-border bg-surface px-4 py-3 text-sm text-foreground file:mr-4 file:rounded-card file:border-0 file:bg-accent file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
                onChange={handlePhotoChange}
                type="file"
              />
              <p className="text-xs leading-6 text-muted">
                推奨: 正方形または縦長の写真。2MB以下。
              </p>
              {photoError ? (
                <p className="text-xs font-semibold text-sub">{photoError}</p>
              ) : null}
            </div>
          </div>
        </Card>

        <Card>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground">
              詳しく入力する（任意）
              <span className="text-sm text-accent transition group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-5 space-y-5">
              <p className="text-sm leading-7 text-muted">
                ここは初期表示では閉じておきます。詳しいタイプ情報やイメージコンサルティングの結果を入力すると、結果ページにまとめて表示します。
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  id="wing"
                  label="ウィング"
                  onChange={(value) => updateField("wing", value)}
                  options={wingOptions}
                  placeholder="未選択"
                  value={form.wing}
                />
                <SelectField
                  id="instinct"
                  label="本能"
                  onChange={(value) => updateField("instinct", value)}
                  options={instinctOptions}
                  placeholder="未選択"
                  value={form.instinct}
                />
                <TextField
                  id="tritype"
                  label="トライタイプ"
                  onChange={(value) => updateField("tritype", value)}
                  placeholder="例: △378"
                  value={form.tritype}
                />
                <TextField
                  id="socionics"
                  label="ソシオニクス（3文字/4文字）"
                  onChange={(value) => updateField("socionics", value)}
                  placeholder="例: ILE(ENTp)"
                  value={form.socionics}
                />
                <TextField
                  id="psychosophy"
                  label="サイコソフィア"
                  onChange={(value) => updateField("psychosophy", value)}
                  placeholder="例: VLEF"
                  value={form.psychosophy}
                />
                <div className="border-t border-border pt-5 sm:col-span-2">
                  <p className="text-sm font-semibold text-foreground">
                    イメージコンサルティング（任意）
                  </p>
                  <p className="mt-1 text-xs leading-6 text-muted">
                    診断済みのものだけ選択してください。未選択なら結果ページには表示しません。
                  </p>
                </div>
                <SelectField
                  id="personalColor"
                  label="16パーソナルカラー診断"
                  onChange={(value) => updateField("personalColor", value)}
                  options={personalColorOptions}
                  placeholder="未選択"
                  value={form.personalColor}
                />
                <SelectField
                  id="faceType"
                  label="顔タイプ診断"
                  onChange={(value) => updateField("faceType", value)}
                  options={faceTypeOptions}
                  placeholder="未選択"
                  value={form.faceType}
                />
                <SelectField
                  id="bodyType"
                  label="骨格タイプ診断"
                  onChange={(value) => updateField("bodyType", value)}
                  options={bodyTypeOptions}
                  placeholder="未選択"
                  value={form.bodyType}
                />
                <div className="hidden sm:block" aria-hidden="true" />
                <TextAreaField
                  id="issue"
                  label="自分で思う課題"
                  onChange={(value) => updateField("issue", value)}
                  placeholder="今気になっていることを短く書けます"
                  value={form.issue}
                />
                <TextAreaField
                  id="impression"
                  label="他人から言われる印象"
                  onChange={(value) => updateField("impression", value)}
                  placeholder="よく言われる印象を短く書けます"
                  value={form.impression}
                />
              </div>
            </div>
          </details>
        </Card>
      </div>

      <aside className="space-y-6">
        <Card className="space-y-4">
          <SectionTitle
            eyebrow="NEXT"
            title="結果ページへ"
            body="必須4項目が揃うと、URLパラメータで結果ページへ進みます。"
          />
          {!isRequiredComplete ? (
            <p className="rounded-card bg-background p-3 text-sm leading-7 text-muted">
              未入力の必須項目があります。左側のエラー表示を確認してください。
            </p>
          ) : (
            <p className="rounded-card bg-background p-3 text-sm leading-7 text-muted">
              入力内容は保存せず、この画面から結果表示にだけ使います。
            </p>
          )}
          <button
            className="focus-ring inline-flex min-h-12 w-full items-center justify-center rounded-card bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-sub disabled:cursor-not-allowed disabled:bg-border disabled:text-muted"
            disabled={!isRequiredComplete}
            type="submit"
          >
            結果を見る
          </button>
        </Card>

        <Card>
          <p className="text-sm leading-7 text-muted">
            本ツールは性格タイプ理論にもとづく自己理解・対人理解の補助です。医学的・心理学的な診断ではなく、結果は確定的な判定ではありません。
          </p>
        </Card>
      </aside>
    </form>
  );
}

type SectionTitleProps = {
  body: string;
  eyebrow: string;
  title: string;
};

function SectionTitle({ body, eyebrow, title }: SectionTitleProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-accent">{eyebrow}</p>
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <p className="text-sm leading-7 text-muted">{body}</p>
    </div>
  );
}

type BaseFieldProps = {
  error?: string;
  id: string;
  label: string;
  value: string;
};

type TextFieldProps = BaseFieldProps & {
  maxLength?: number;
  onChange: (value: string) => void;
  placeholder: string;
};

function TextField({
  error = "",
  id,
  label,
  maxLength,
  onChange,
  placeholder,
  value,
}: TextFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-foreground" htmlFor={id}>
        {label}
      </label>
      <input
        className="focus-ring min-h-12 w-full rounded-card border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/70"
        id={id}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        value={value}
      />
      {error ? <p className="text-xs font-semibold text-sub">{error}</p> : null}
    </div>
  );
}

type SelectFieldProps = BaseFieldProps & {
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
};

function SelectField({
  error = "",
  id,
  label,
  onChange,
  options,
  placeholder,
  value,
}: SelectFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-foreground" htmlFor={id}>
        {label}
      </label>
      <select
        className="focus-ring min-h-12 w-full rounded-card border border-border bg-surface px-4 py-3 text-sm text-foreground"
        id={id}
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <p className="text-xs font-semibold text-sub">{error}</p> : null}
    </div>
  );
}

type TextAreaFieldProps = BaseFieldProps & {
  onChange: (value: string) => void;
  placeholder: string;
};

function TextAreaField({
  id,
  label,
  onChange,
  placeholder,
  value,
}: TextAreaFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-foreground" htmlFor={id}>
        {label}
      </label>
      <textarea
        className="focus-ring min-h-28 w-full resize-y rounded-card border border-border bg-surface px-4 py-3 text-sm leading-7 text-foreground placeholder:text-muted/70"
        id={id}
        maxLength={160}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        value={value}
      />
    </div>
  );
}
