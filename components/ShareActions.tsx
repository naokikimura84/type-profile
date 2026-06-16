"use client";

import { useEffect, useState } from "react";

type ShareActionsProps = {
  shareText: string;
};

const sessionLpUrl = "#replace-session-lp-url";
const lineUrl = "#replace-line-url";

export function ShareActions({ shareText }: ShareActionsProps) {
  const [currentUrl, setCurrentUrl] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  async function handleShare() {
    const url = currentUrl || window.location.href;
    const textWithUrl = `${shareText}\n${url}`;
    const nav = navigator as Navigator & {
      share?: (data: { text?: string; title?: string; url?: string }) => Promise<void>;
    };

    try {
      if (nav.share) {
        await nav.share({
          title: "タイププロファイル",
          text: shareText,
          url,
        });
        setMessage("共有画面を開きました。");
        return;
      }

      await navigator.clipboard.writeText(textWithUrl);
      setMessage("共有文をコピーしました。");
    } catch {
      setMessage("共有できませんでした。ブラウザの共有機能を確認してください。");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          className="focus-ring inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-card bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-sub"
          onClick={handleShare}
          type="button"
        >
          <i aria-hidden="true" className="fa-brands fa-x-twitter" />
          Xで共有する
        </button>
        <a
          className="focus-ring inline-flex min-h-12 flex-1 flex-col items-center justify-center rounded-card border border-border bg-surface px-5 py-3 text-sm font-semibold text-sub transition hover:border-accent hover:text-foreground"
          href={lineUrl}
        >
          <span className="inline-flex items-center gap-2">
            <i aria-hidden="true" className="fa-brands fa-line" />
            LINE登録
          </span>
          <span className="block text-xs font-normal text-muted">
            URL要差し替え
          </span>
        </a>
        <a
          className="focus-ring inline-flex min-h-12 flex-1 flex-col items-center justify-center rounded-card border border-border bg-surface px-5 py-3 text-sm font-semibold text-sub transition hover:border-accent hover:text-foreground"
          href={sessionLpUrl}
        >
          <span className="inline-flex items-center gap-2">
            <i aria-hidden="true" className="fa-solid fa-user-tie" />
            セッションLP
          </span>
          <span className="block text-xs font-normal text-muted">
            URL要差し替え
          </span>
        </a>
      </div>
      {message ? <p className="text-sm text-muted">{message}</p> : null}
    </div>
  );
}
