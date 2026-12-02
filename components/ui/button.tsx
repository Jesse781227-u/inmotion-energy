import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "dark" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center rounded-full text-base font-medium leading-none transition-[background-color,color,border-color,transform] duration-300 ease-expo active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary: "border border-orange bg-orange text-ink hover:border-bone hover:bg-bone",
  secondary: "border border-bone/35 text-bone hover:border-bone hover:bg-bone hover:text-ink",
  light: "border border-ink bg-ink text-bone hover:border-orange hover:bg-orange hover:text-ink",
  dark: "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-bone",
  ghost: "text-bone hover:text-orange",
};

const sizes: Record<Size, string> = { md: "px-5 py-3.5", lg: "px-7 py-[1.1rem]" };

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: CommonProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={cn(base, variants[variant], variant === "ghost" ? "p-0" : sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  prefetch,
}: CommonProps & { href: string; prefetch?: boolean }) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={cn(base, variants[variant], variant === "ghost" ? "p-0" : sizes[size], className)}
    >
      {children}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className,
  tone = "dark",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-block bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat pb-1 text-base font-medium transition-[background-size,color] duration-500 ease-expo [background-image:linear-gradient(currentColor,currentColor)] hover:bg-[length:0%_1px]",
        tone === "dark" ? "text-bone hover:text-orange" : "text-charcoal hover:text-crimson",
        className,
      )}
    >
      {children}
    </Link>
  );
}
