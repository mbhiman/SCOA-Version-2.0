"use client";

import { motion, type MotionProps } from "motion/react";
import { fadeIn, slideUp, scaleIn } from "@/lib/animations";
import type { ReactNode } from "react";

type AnimationType = "fadeIn" | "slideUp" | "scaleIn";

interface FadeInProps extends Omit<MotionProps, "variants"> {
  children: ReactNode;
  type?: AnimationType;
  delay?: number;
  className?: string;
}

const variantMap = { fadeIn, slideUp, scaleIn };

/**
 * Reusable animation wrapper.
 * Accepts a `type` prop to select from the centralized preset library.
 */
export default function FadeIn({
  children,
  type = "fadeIn",
  delay = 0,
  className,
  ...props
}: FadeInProps) {
  return (
    <motion.div
      variants={variantMap[type]}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
