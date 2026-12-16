import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/** Dashboard field look: 44px tall, radius 10, strong border, brand focus ring. */
export const inputClass = cn(
  "h-11 w-full rounded-[10px] border border-ky-border-strong bg-ky-bg-surface px-3 text-sm text-ky-text",
  "placeholder:text-ky-text-secondary outline-none transition-[border-color,box-shadow]",
  "focus-visible:border-ky-primary focus-visible:ring-[3px] focus-visible:ring-ky-ring",
  "aria-invalid:border-ky-danger disabled:cursor-not-allowed disabled:opacity-60",
);

export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-ky-text">
        {label}
        {required && <span className="ml-0.5 text-ky-primary-text" aria-hidden>*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-ky-danger">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-ky-text-secondary">{hint}</p>
      ) : null}
    </div>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClass, className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(inputClass, "h-auto min-h-28 resize-y py-2.5 leading-6", className)} {...props} />;
}
