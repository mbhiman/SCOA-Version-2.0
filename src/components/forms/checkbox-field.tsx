"use client";

import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, ReactNode } from "react";

interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label:      ReactNode;   // ReactNode allows embedded links in Terms labels
  error?:     string;
  className?: string;
}

/**
 * CheckboxField
 * Accessible checkbox + label pair.
 * Label is ReactNode so Terms & Conditions can embed anchor links inline.
 * Uses form-checkbox-row utility.
 */
export default function CheckboxField({
  label, error, className, id, ...props
}: CheckboxFieldProps) {
  const uid = id ?? `chk-${Math.random().toString(36).slice(2, 8)}`;

  return (
    <div className="flex flex-col gap-0.5">
      <div className={cn("form-checkbox-row", className)}>
        <input
          type="checkbox"
          id={uid}
          className="mt-0.5 h-4 w-4 rounded border-border shrink-0 cursor-pointer accent-[var(--primary)]"
          {...props}
        />
        <label
          htmlFor={uid}
          className="text-sm text-foreground font-ui leading-relaxed cursor-pointer select-none"
        >
          {label}
        </label>
      </div>
      {error && <p className="form-error pl-7">{error}</p>}
    </div>
  );
}
