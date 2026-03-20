"use client";

import { cn } from "@/lib/utils";
import type { SelectHTMLAttributes } from "react";

export type SelectOption = { value: string; label: string };

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label:        string;
  options:      SelectOption[];
  placeholder?: string;
  error?:       string;
  hint?:        string;
  className?:   string;
  wrapperClassName?: string;
}

/**
 * SelectField
 * A styled <select> matching the design system's input-field exactly.
 * Uses form-select utility (same border/bg/focus ring as input-field).
 *
 * Features:
 *   - Custom SVG chevron (no external icon dep)
 *   - Disabled state for dependent dropdowns (visual + UX feedback)
 *   - Error + hint message support
 */
export default function SelectField({
  label, options, placeholder = "Select an option",
  error, hint, className, wrapperClassName, ...props
}: SelectFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
      <label className="form-label">{label}</label>
      <div className="relative">
        <select
          className={cn(
            "form-select",
            error && "!border-red-500 focus:!shadow-[0_0_0_3px_rgba(239,68,68,0.15)]",
            className
          )}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Chevron — pointer-events-none so clicks pass through to select */}
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </span>
      </div>

      {error && <p className="form-error">{error}</p>}
      {!error && hint && (
        <p className="text-xs text-muted font-ui mt-0.5">{hint}</p>
      )}
    </div>
  );
}
