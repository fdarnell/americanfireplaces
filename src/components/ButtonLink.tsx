import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-13 cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 " +
  "text-[0.95rem] font-medium tracking-[0.04em] transition-all duration-300 " +
  "ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] [touch-action:manipulation] " +
  "[&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5";

const variants = {
  primary:
    "text-[#2A1503] bg-gradient-to-br from-[#F6BE6E] via-ember to-ember-deep " +
    "shadow-[0_10px_34px_-10px_rgba(233,113,38,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] " +
    "hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-12px_rgba(233,113,38,0.7),inset_0_1px_0_rgba(255,255,255,0.35)]",
  ghost:
    "border border-hairline-strong bg-ink/[0.02] text-ink " +
    "hover:-translate-y-0.5 hover:border-ember hover:text-ember",
} as const;

type Props = {
  href: string;
  variant?: keyof typeof variants;
  external?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  className = "",
  children,
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external || href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
