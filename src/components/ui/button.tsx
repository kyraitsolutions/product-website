import { Slot } from "radix-ui";
import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Same button as the dashboard's KyraButton, so the website and the app feel like one product.
 * primary = solid brand (one per view) · secondary = outlined · ghost = text · link = brand text
 * `asChild` styles a <Link> or <a> as a button.
 */
export type ButtonVariant = "primary" | "secondary" | "ghost" | "link" | "inverse";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const BASE =
  "group/btn inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium outline-none transition-[background-color,color,box-shadow,transform] duration-200 " +
  "focus-visible:ring-2 focus-visible:ring-ky-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ky-bg-surface active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-ky-primary text-ky-primary-foreground shadow-[0_8px_20px_-8px_color-mix(in_srgb,var(--ky-brand-700)_60%,transparent)] hover:bg-ky-primary-hover",
  secondary:
    "border border-ky-border-strong bg-ky-bg-surface text-ky-text hover:bg-ky-bg-surface-sunken",
  ghost: "text-ky-text hover:bg-ky-bg-surface-sunken",
  link: "h-auto rounded-md px-0 text-ky-primary-text underline-offset-4 hover:underline active:scale-100",
  /** For dark or brand-coloured panels. */
  inverse: "bg-white text-ky-brand-800 hover:bg-ky-brand-50",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5",
  md: "h-10 px-4",
  lg: "h-12 px-6 text-[15px]",
  icon: "size-10 p-0",
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(BASE, VARIANTS[variant], variant !== "link" && SIZES[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  loading?: boolean;
  loadingText?: ReactNode;
};

export function Button({
  variant,
  size,
  asChild,
  loading,
  loadingText,
  disabled,
  className,
  children,
  type,
  ...props
}: ButtonProps) {
  const classes = buttonClass({ variant, size, className });
  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }
  return (
    <button type={type ?? "button"} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading ? (
        <>
          <Loader2 className="animate-spin" aria-hidden />
          {loadingText ?? children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
