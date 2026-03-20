"use client";

import { motion } from "motion/react";
import { slideUp } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface FormSectionProps {
  step:      number;
  title:     string;
  subtitle?: string;
  children:  ReactNode;
  className?: string;
}

/**
 * FormSection
 * Wraps a group of related fields inside a titled, numbered card panel.
 * Visual pattern borrowed from admin UI: rounded-xl border bg-card.
 *
 * Utilities: form-section, form-section-title
 */
export default function FormSection({
  step, title, subtitle, children, className,
}: FormSectionProps) {
  return (
    <motion.div variants={slideUp} className={cn("form-section", className)}>
      {/* Header row */}
      <div className="form-section-title">
        <span className="flex-center w-7 h-7 rounded-full bg-primary text-white
                         text-xs font-bold font-ui shrink-0">
          {step}
        </span>
        <div>
          <h3 className="text-foreground font-semibold text-[0.9375rem] font-ui leading-snug">
            {title}
          </h3>
          {subtitle && (
            <p className="text-muted text-xs font-ui mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Fields */}
      {children}
    </motion.div>
  );
}
