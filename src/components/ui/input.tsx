"use client";

import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?:  React.ReactNode;
}

/**
 * Input — labeled form field with optional leading icon and error state.
 *
 * Token usage:
 *   text-foreground  → label color
 *   text-muted       → icon color (inherits currentColor)
 *   input-field      → @utility in globals.css handles all field styling
 *                      (border, bg, focus ring, placeholder — all via CSS vars)
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-foreground font-ui text-sm font-medium">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            className={cn(
              "input-field",
              icon  && "pl-10",
              error && "!border-red-500 focus:!shadow-[0_0_0_3px_rgba(239,68,68,0.15)]",
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="text-xs text-red-500 mt-0.5 font-ui">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
