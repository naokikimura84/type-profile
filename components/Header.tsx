import Link from "next/link";
import { Container } from "@/components/Container";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TypeTheoryMenu } from "@/components/TypeTheoryMenu";

const navItems = [
  { href: "/", icon: "fa-house", label: "トップ" },
  { href: "/create", icon: "fa-pen-nib", label: "作成" },
  { href: "/result", icon: "fa-id-card", label: "結果" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/94 backdrop-blur">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-3">
        <Link
          href="/"
          className="focus-ring tap-highlight inline-flex min-w-0 flex-col rounded-card"
          aria-label="タイププロファイル トップへ"
        >
          <span className="truncate text-base font-semibold text-foreground">
            タイププロファイル
          </span>
          <span className="hidden text-xs text-muted sm:inline">
            Profile Laboratory
          </span>
        </Link>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <nav
            aria-label="主要ナビゲーション"
            className="min-w-0 overflow-x-auto pb-1 sm:overflow-visible"
          >
            <ul className="flex w-max items-center gap-1 rounded-card border border-border bg-surface p-1 text-sm text-sub shadow-card">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="focus-ring tap-highlight flex items-center gap-1.5 rounded-card px-2 py-2 transition hover:bg-background hover:text-foreground sm:px-3"
                  >
                    <i aria-hidden="true" className={`fa-solid ${item.icon} text-[12px]`} />
                    {item.label}
                  </Link>
                </li>
              ))}
              <TypeTheoryMenu />
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
