import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger" | "suggestion";

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
};

const toneClass: Record<BadgeTone, string> = {
  neutral: "border-slate-200 bg-slate-50 text-slate-600",
  primary: "border-indigo-100 bg-indigo-50 text-indigo-700",
  success: "border-emerald-100 bg-emerald-50 text-emerald-700",
  warning: "border-amber-100 bg-amber-50 text-amber-700",
  danger: "border-rose-100 bg-rose-50 text-rose-700",
  suggestion: "border-emerald-100 bg-emerald-50 text-emerald-700",
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium", toneClass[tone], className)}>
      {children}
    </span>
  );
}

export function statusTone(value?: string): BadgeTone {
  if (value === "优先看" || value === "可以投" || value === "转行友好") return "success";
  if (value === "谨慎投" || value === "转行中等") return "warning";
  if (value === "不优先" || value === "转行较难") return "danger";
  return "neutral";
}
