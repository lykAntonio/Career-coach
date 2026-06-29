import { BriefcaseBusiness, MapPinned, Sparkles, TrendingUp } from "lucide-react";
import { type Job, parseSalaryRange } from "@/lib/jobs";

type JobStatsProps = {
  jobs: Job[];
};

export function JobStats({ jobs }: JobStatsProps) {
  const cityCount = new Set(jobs.map((job) => job.city).filter(Boolean)).size;
  const friendlyCount = jobs.filter((job) => job.career_change_friendliness === "高").length;
  const highSalaryCount = jobs.filter((job) => (parseSalaryRange(job.salary_range)?.max || 0) >= 40).length;

  const stats = [
    { label: "岗位总数", value: jobs.length, icon: BriefcaseBusiness, tone: "text-indigo-600 bg-indigo-50" },
    { label: "覆盖城市数", value: cityCount, icon: MapPinned, tone: "text-slate-600 bg-slate-50" },
    { label: "转行友好岗位", value: friendlyCount, icon: Sparkles, tone: "text-emerald-600 bg-emerald-50" },
    { label: "高薪岗位", value: highSalaryCount, icon: TrendingUp, tone: "text-indigo-600 bg-indigo-50" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-3xl border border-slate-200/80 bg-white/88 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{stat.value}</p>
            </div>
            <span className={`grid h-11 w-11 place-items-center rounded-2xl ${stat.tone}`}>
              <stat.icon className="h-5 w-5" />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
