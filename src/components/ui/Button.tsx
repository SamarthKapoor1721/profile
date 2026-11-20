"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  href?: string;
  external?: boolean;
  withArrow?: boolean;
}

const variants: Record<Variant, string> = {
  primary: "border border-transparent bg-primary text-black hover:bg-primary-50",
  secondary: "border border-border-soft bg-background-elevated text-foreground hover:border-foreground/40",
  ghost: "border border-transparent text-foreground-muted hover:text-primary",
};

export default function Button({
  variant = "primary",
  href,
  external,
  withArrow,
  className,
  children,
  ...props
}: ButtonProps) {
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold disabled:cursor-wait disabled:opacity-60",
    "transition-all duration-150 focus-ring",
    variants[variant],
    className,
  );

  const content = (
    <>
      {children}
      {withArrow && <ArrowUpRight className="h-4 w-4" />}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a className={base} href={href} target="_blank" rel="noreferrer">
          {content}
        </a>
      );
    }
    return (
      <Link className={base} href={href}>
        {content}
      </Link>
    );
  }

  return (
    <button className={base} {...props}>
      {content}
    </button>
  );
}
