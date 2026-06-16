import Link from "next/link";
import { Container } from "@/components/Container";

const footerLinks = [
  { href: "/about", icon: "fa-circle-info", label: "概要" },
  { href: "/terms", icon: "fa-file-contract", label: "利用規約" },
  { href: "/privacy", icon: "fa-shield-halved", label: "Privacy" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/85">
      <Container className="space-y-5 py-7 text-sm text-muted">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 font-semibold text-foreground">
              <i aria-hidden="true" className="fa-solid fa-layer-group text-accent" />
              タイププロファイル
            </p>
            <p className="mt-1 text-xs">
              性格タイプを、静かに整理するプロフィールカード。
            </p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                className="focus-ring tap-highlight inline-flex items-center gap-1.5 rounded-card transition hover:text-foreground"
                href={link.href}
                key={link.href}
              >
                <i aria-hidden="true" className={`fa-solid ${link.icon} text-[12px]`} />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="text-xs">© 2026 タイププロファイル</p>
      </Container>
    </footer>
  );
}
