import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "accent" | "outline" | "ghost" | "onDark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-150 disabled:opacity-50";

const variants: Record<Variant, string> = {
  solid: "bg-primary text-primary-foreground hover:bg-ink/85",
  accent: "bg-accent text-accent-foreground hover:bg-accent/85",
  outline: "border border-ink/25 text-foreground hover:bg-secondary",
  ghost: "text-foreground hover:bg-secondary",
  onDark: "border border-background/40 text-background hover:bg-background hover:text-ink",
};

export function ActionLink({
  to,
  variant = "solid",
  className,
  children,
  ...rest
}: { to: string; variant?: Variant; className?: string; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  "to" | "className" | "children"
>) {
  return (
    <Link to={to} className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

export function ActionAnchor({
  variant = "solid",
  className,
  children,
  ...rest
}: { variant?: Variant } & ComponentProps<"a">) {
  return (
    <a className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </a>
  );
}
