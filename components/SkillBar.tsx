import { cn } from "@/lib/utils";

type SkillBarProps = {
  label: string;
  value: number;
  tone?: "indigo" | "emerald" | "amber" | "rose" | "blue";
};

const gradients = {
  indigo: "from-indigo-500 to-violet-500",
  emerald: "from-emerald-500 to-teal-500",
  amber: "from-indigo-500 to-violet-500",
  rose: "from-rose-500 to-orange-400",
  blue: "from-indigo-500 to-violet-500",
};

export function SkillBar({ label, value, tone = "indigo" }: SkillBarProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="text-slate-500">{value}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div className={cn("h-full rounded-full bg-gradient-to-r", gradients[tone])} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
