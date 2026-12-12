import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "invert";

// GOV.UK-style buttons: flat colour with a hard 2px bottom edge that makes
// them read as pressable, and a "pressed" state that removes it.
const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-ht-blue-700 text-white shadow-[0_2px_0_var(--color-ht-blue-950)] hover:bg-ht-blue-800 hover:text-white",
  secondary:
    "bg-ht-blue-100 text-ht-blue-900 shadow-[0_2px_0_var(--color-ht-blue-200)] hover:bg-ht-blue-200 hover:text-ht-blue-900",
  invert:
    "bg-white text-ht-blue-800 shadow-[0_2px_0_var(--color-ht-blue-950)] hover:bg-ht-blue-50 hover:text-ht-blue-900",
};

const BASE_CLASSES =
  "inline-flex min-h-11 items-center justify-center gap-2 px-6 py-2.5 text-base font-bold no-underline transition-colors active:translate-y-0.5 active:shadow-none";

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ...rest
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
