import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: string;
  hint?: string;
  icon?: LucideIcon;
  tone?: "indigo" | "emerald" | "amber" | "rose" | "blue";
};

const toneMap = {
  indigo: "from-indigo-500 to-violet-500 text-indigo-700 bg-indigo-50",
  emerald: "from-emerald-500 to-teal-500 text-emerald-700 bg-emerald-50",
  amber: "from-amber-500 to-orange-500 text-amber-700 bg-amber-50",
  rose: "from-rose-500 to-pink-500 text-rose-700 bg-rose-50",
  blue: "from-indigo-500 to-violet-500 text-indigo-700 bg-indigo-50",
};

export function MetricCard({ label, value, hint, icon: Icon, tone = "indigo" }: MetricCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/88 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl">
      <div className={cn("-mx-5 -mt-5 mb-5 h-1 bg-gradient-to-r", toneMap[tone].split(" ").slice(0, 2).join(" "))} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
        </div>
        {Icon ? (
          <div className={cn("rounded-2xl p-3", toneMap[tone].split(" ").slice(2).join(" "))}>
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
      </div>
      {hint ? <p className="mt-4 text-sm leading-6 text-slate-500">{hint}</p> : null}
      <div className="mt-5 h-1.5 rounded-full bg-slate-100">
        <div className={cn("h-full w-2/3 rounded-full bg-gradient-to-r", toneMap[tone].split(" ").slice(0, 2).join(" "))} />
      </div>
    </div>
  );
}
