import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: "primary" | "secondary" | "light";
  children: ReactNode;
};

export function ButtonLink({
  className = "",
  variant = "primary",
  children,
  ...props
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-gold text-navy shadow-[0_18px_45px_rgba(212,175,55,0.22)] hover:bg-gold-strong",
    secondary:
      "border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/18",
    light:
      "border border-navy/15 bg-white text-navy shadow-[0_14px_35px_rgba(9,24,46,0.08)] hover:border-gold/70",
  };

  return (
    <Link
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-bold uppercase tracking-[0.14em] transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
