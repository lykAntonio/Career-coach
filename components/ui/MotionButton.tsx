"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

const buttonMotion = {
  whileHover: { scale: 1.02, y: -1 },
  whileTap: { scale: 0.96 },
  transition: { type: "spring", stiffness: 400, damping: 20 },
} as const;

export function MotionButton(props: HTMLMotionProps<"button">) {
  return <motion.button {...buttonMotion} {...props} />;
}

export function MotionLink(props: HTMLMotionProps<"a">) {
  return <motion.a {...buttonMotion} {...props} />;
}
