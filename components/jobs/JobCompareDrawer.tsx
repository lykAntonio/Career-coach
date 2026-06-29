"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GitCompareArrows, Trash2, X } from "lucide-react";
import { useState } from "react";
import { type Job, formatLocation, formatSalaryDisplay, getReadableTagLabel, isValidDisplayValue, normalizeTags } from "@/lib/jobs";
import { MotionButton } from "@/components/ui/MotionButton";

type JobCompareDrawerProps = {
  jobs: Job[];
  onRemove: (jobId: string) => void;
  onClear: () => void;
};

const fields = [
  ["岗位名称", "job_title"],
  ["公司", "company_name"],
  ["城市", "city"],
  ["薪资", "salary_range"],
  ["年限", "experience"],
  ["学历", "education"],
  ["岗位方向", "job_direction"],
  ["技术门槛", "technical_barrier"],
  ["转行友好度", "career_change_friendliness"],
  ["推荐等级", "base_application_priority"],
  ["作品集建议", "portfolio_suggestion"],
  ["面试重点", "interview_focus"],
] as const;

function displayValue(job: Job, key: string) {
  const value = job[key];
  if (key === "city") return formatLocation(job.city, job.district) || "未填写";
  if (key === "salary_range") return formatSalaryDisplay(job.salary_range);
  if (key === "technical_barrier" || key === "career_change_friendliness" || key === "base_application_priority" || key === "portfolio_suggestion") {
    return getReadableTagLabel(key, String(value || ""));
  }
  if (Array.isArray(value)) return normalizeTags(value).join("、") || "未填写";
  if (key === "job_direction" || key === "interview_focus") return normalizeTags(value).join("、") || "未填写";
  return isValidDisplayValue(value) ? String(value) : "未填写";
}

export function JobCompareDrawer({ jobs, onRemove, onClear }: JobCompareDrawerProps) {
  const [open, setOpen] = useState(false);
  if (!jobs.length) return null;

  return (
    <>
      <div className="fixed inset-x-0 bottom-4 z-50 mx-auto max-w-4xl px-4">
        <div className="flex flex-col gap-3 rounded-[1.5rem] border border-slate-200/80 bg-white/90 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.14)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
              <GitCompareArrows className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-950">岗位对比</p>
              <p className="text-sm text-slate-500">已选 {jobs.length}/3</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {jobs.map((job) => (
              <span key={job.id} className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                {job.job_title || "未填写岗位"}
            <MotionButton type="button" onClick={() => onRemove(job.id)} className="text-slate-400 hover:text-rose-500">
              <X className="h-3.5 w-3.5" />
            </MotionButton>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <MotionButton type="button" onClick={onClear} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
              <Trash2 className="h-4 w-4" />
              清空
            </MotionButton>
            <MotionButton type="button" onClick={() => setOpen(true)} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/15">
              查看对比
            </MotionButton>
          </div>
        </div>
      </div>

      <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[115] bg-slate-950/35 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="mx-auto flex max-h-[92vh] max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/95 shadow-[0_28px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <p className="text-sm font-semibold text-indigo-600">岗位对比</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">最多 3 个岗位横向比较</h3>
              </div>
              <MotionButton type="button" onClick={() => setOpen(false)} className="rounded-full border border-slate-200 p-2 text-slate-500">
                <X className="h-5 w-5" />
              </MotionButton>
            </div>
            <div className="overflow-auto p-5">
              <div className="min-w-[760px] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
                <div className="grid bg-slate-100/80" style={{ gridTemplateColumns: `180px repeat(${jobs.length}, minmax(180px, 1fr))` }}>
                  <div className="border-b border-r border-slate-200 p-4 text-sm font-semibold text-slate-600">字段</div>
                  {jobs.map((job) => (
                    <div key={job.id} className="break-words border-b border-r border-slate-200 p-4 text-sm font-semibold text-slate-950">
                      {job.job_title || "未填写岗位"}
                    </div>
                  ))}
                </div>
                {fields.map(([label, key]) => (
                  <div key={key} className="grid" style={{ gridTemplateColumns: `180px repeat(${jobs.length}, minmax(180px, 1fr))` }}>
                    <div className="border-b border-r border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-600">{label}</div>
                    {jobs.map((job) => (
                      <div key={`${job.id}-${key}`} className="break-words border-b border-r border-slate-200 p-4 text-sm leading-6 text-slate-700">
                        {displayValue(job, key)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
      </AnimatePresence>
    </>
  );
}
