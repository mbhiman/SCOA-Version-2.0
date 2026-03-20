"use client";

import { cn } from "@/lib/utils";
import type { TextareaHTMLAttributes } from "react";

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label:      string;
  error?:     string;
  hint?:      string;
  className?: string;
}

/**
 * TextareaField
 * Multi-line input styled to match input-field exactly.
 * Uses form-textarea utility.
 */
export default function TextareaField({
  label, error, hint, className, ...props
}: TextareaFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="form-label">{label}</label>
      <textarea
        className={cn(
          "form-textarea",
          error && "!border-red-500 focus:!shadow-[0_0_0_3px_rgba(239,68,68,0.15)]",
          className
        )}
        {...props}
      />
      {error && <p className="form-error">{error}</p>}
      {!error && hint && <p className="text-xs text-muted font-ui mt-0.5">{hint}</p>}
    </div>
  );
}
