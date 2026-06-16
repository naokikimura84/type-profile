import Link from "next/link";

const theoryItems = [
  {
    href: "/theory/enneagram",
    icon: "fa-circle-nodes",
    label: "エニアグラム",
  },
  {
    href: "/theory/16-types",
    icon: "fa-layer-group",
    label: "16タイプ",
  },
  {
    href: "/theory/socionics",
    icon: "fa-diagram-project",
    label: "ソシオニクス",
  },
  {
    href: "/theory/psychosophy",
    icon: "fa-gem",
    label: "サイコソフィア",
  },
];

export function TypeTheoryMenu() {
  return (
    <li className="relative">
      <details className="group">
        <summary className="focus-ring tap-highlight flex cursor-pointer list-none items-center gap-1.5 rounded-card px-2 py-2 transition hover:bg-background hover:text-foreground sm:px-3">
          <i aria-hidden="true" className="fa-solid fa-book-open text-[12px]" />
          タイプ論
          <i
            aria-hidden="true"
            className="fa-solid fa-chevron-down text-[10px] transition group-open:rotate-180"
          />
        </summary>
        <div className="fixed left-4 right-4 top-[76px] z-40 rounded-card border border-border bg-surface p-2 shadow-card sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-56">
          <div className="grid gap-1">
            {theoryItems.map((item) => (
              <Link
                className="focus-ring tap-highlight flex items-center gap-2 rounded-card px-3 py-2 text-sm font-semibold text-sub transition hover:bg-background hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                <i
                  aria-hidden="true"
                  className={`fa-solid ${item.icon} w-4 text-center text-[12px] text-accent`}
                />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </details>
    </li>
  );
}
