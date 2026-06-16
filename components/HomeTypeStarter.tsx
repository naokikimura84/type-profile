"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { personalityTypeOptions } from "@/lib/formOptions";

export function HomeTypeStarter() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState("");

  function goToCreate(value: string) {
    if (!value) {
      return;
    }

    router.push(`/create?mbti=${encodeURIComponent(value)}#profile-form`);
  }

  return (
    <form
      className="space-y-4 rounded-card border border-border bg-surface p-4 shadow-card sm:p-5"
      onSubmit={(event) => {
        event.preventDefault();
        goToCreate(selectedType);
      }}
    >
      <div className="space-y-2">
        <label
          className="text-sm font-semibold text-foreground"
          htmlFor="home-mbti"
        >
          16Personalitiesタイプ
        </label>
        <div className="relative">
          <i
            aria-hidden="true"
            className="fa-solid fa-compass absolute left-4 top-1/2 -translate-y-1/2 text-accent"
          />
          <select
            className="focus-ring min-h-14 w-full rounded-card border border-border bg-background px-11 py-3 text-base font-semibold text-foreground"
            id="home-mbti"
            onChange={(event) => {
              const value = event.target.value;
              setSelectedType(value);
              goToCreate(value);
            }}
            value={selectedType}
          >
            <option value="">タイプを選択</option>
            {personalityTypeOptions.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        className="focus-ring tap-highlight inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-card bg-accent px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-sub disabled:cursor-not-allowed disabled:bg-border disabled:text-muted"
        disabled={!selectedType}
        type="submit"
      >
        <i aria-hidden="true" className="fa-solid fa-arrow-right" />
        次の入力へ
      </button>
    </form>
  );
}
