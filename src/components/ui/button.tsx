"use client";

import { motion } from "motion/react";
import { buttonHover, buttonTap } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size    = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  Variant;
  size?:     Size;
  children:  ReactNode;
  fullWidth?: boolean;
  loading?:  boolean;
}

/**
 * Button — three variants, three sizes, loading state.
 *
 * Variants delegate to @utility classes in globals.css:
 *   primary   → btn-primary  (bg: --primary, font: --font-ui)
 *   secondary → btn-secondary (border: --border, hover: --primary)
 *   ghost     → btn-ghost    (transparent, border: --border)
 *
 * Size classes add padding overrides on top of the utility base.
 * No hardcoded colors anywhere.
 */
const variantClasses: Record<Variant, string> = {
  primary:   "btn-primary",
  secondary: "btn-secondary",
  ghost:     "btn-ghost",
};

const sizeClasses: Record<Size, string> = {
  sm: "!px-4 !py-2 !text-sm",
  md: "!px-6 !py-3 !text-base",
  lg: "!px-8 !py-4 !text-lg",
};

export default function Button({
  variant  = "primary",
  size     = "md",
  children,
  fullWidth = false,
  loading   = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      whileHover={!isDisabled ? buttonHover : undefined}
      whileTap={!isDisabled  ? buttonTap   : undefined}
      className={cn(
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        isDisabled && "!opacity-55 !cursor-not-allowed !transform-none !shadow-none",
        className
      )}
      disabled={isDisabled}
      {...(props as any)}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg"
            fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10"
              stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
          {children}
        </span>
      ) : children}
    </motion.button>
  );
}
