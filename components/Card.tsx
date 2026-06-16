import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <section
      className={`rounded-card border border-border bg-surface p-5 shadow-card sm:p-6 ${className}`}
    >
      {children}
    </section>
  );
}
