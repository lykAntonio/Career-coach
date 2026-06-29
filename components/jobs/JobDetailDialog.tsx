"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BarChart3, X } from "lucide-react";
import { type Job, formatLocation, formatSalaryDisplay, getReadableTagLabel, isValidDisplayValue, normalizeTags } from "@/lib/jobs";
import { Badge } from "@/components/ui/Badge";
import { MotionButton, MotionLink } from "@/components/ui/MotionButton";

type JobDetailDialogProps = {
  job: Job | null;
  onClose: () => void;
  onAnalyzeMatch: () => void;
};

function Tags({ items }: { items: unknown }) {
  const tags = normalizeTags(items);
  if (!tags.length) return <span className="text-sm text-slate-400">未填写</span>;
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge key={tag} tone="neutral" className="px-3 py-1 text-xs">
          {tag}
        </Badge>
      ))}
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  if (!isValidDisplayValue(value)) return null;
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
      <p className="text-xs font-semibold text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}

export function JobDetailDialog({ job, onClose, onAnalyzeMatch }: JobDetailDialogProps) {
  const hasUrl = Boolean(job?.job_url);

  return (
    <AnimatePresence>
      {job ? (
    <motion.div
      className="fixed inset-0 z-[110] bg-slate-950/35 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="mx-auto flex max-h-[80vh] max-w-5xl flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/95 shadow-[0_28px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-6">
          <div>
            <p className="text-sm font-semibold text-indigo-600">{job.company_name || "未填写公司"}</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{job.job_title || "未填写岗位名称"}</h3>
            <p className="mt-2 text-sm text-slate-500">
              {[formatLocation(job.city, job.district), formatSalaryDisplay(job.salary_range)].filter(Boolean).join(" ｜ ")}
            </p>
          </div>
          <MotionButton onClick={onClose} className="rounded-full border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-slate-50" type="button">
            <X className="h-5 w-5" />
          </MotionButton>
        </div>

        <div className="overflow-y-auto p-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="学历要求" value={job.education} />
            <Field label="年限要求" value={job.experience} />
            <Field label="技术要求" value={getReadableTagLabel("technical_barrier", job.technical_barrier)} />
            <Field label="代码要求" value={getReadableTagLabel("coding_requirement", job.coding_requirement)} />
            <Field label="行业经验" value={normalizeTags(job.industry_experience_requirement).join("、") || "未填写"} />
            <Field label="作品集建议" value={getReadableTagLabel("portfolio_suggestion", job.portfolio_suggestion)} />
            <Field label="岗位难度" value={getReadableTagLabel("job_difficulty", job.job_difficulty)} />
            <Field label="推荐等级" value={getReadableTagLabel("base_application_priority", job.base_application_priority)} />
            <Field label="转行友好" value={getReadableTagLabel("career_change_friendliness", job.career_change_friendliness)} />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50/70 p-5">
              <p className="font-semibold text-slate-950">完整 JD</p>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600">{job.job_description || "未填写"}</p>
            </div>
            <div className="space-y-5">
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50/70 p-5">
                <p className="mb-3 font-semibold text-slate-950">岗位方向</p>
                <Tags items={job.job_direction} />
              </div>
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50/70 p-5">
                <p className="mb-3 font-semibold text-slate-950">AI 技能标签</p>
                <Tags items={job.ai_skill_tags} />
              </div>
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50/70 p-5">
                <p className="mb-3 font-semibold text-slate-950">产品能力标签</p>
                <Tags items={job.product_skill_tags} />
              </div>
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50/70 p-5">
                <p className="mb-3 font-semibold text-slate-950">业务场景标签</p>
                <Tags items={job.business_scene_tags} />
              </div>
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50/70 p-5">
                <p className="mb-3 font-semibold text-slate-950">面试重点</p>
                <Tags items={job.interview_focus} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 p-5 sm:flex-row sm:justify-end">
          <MotionButton
            type="button"
            onClick={onAnalyzeMatch}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-700 transition hover:-translate-y-0.5"
          >
            <BarChart3 className="h-4 w-4" />
            分析匹配度
          </MotionButton>
          {hasUrl ? (
            <MotionLink
              href={job.job_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
            >
              去 Boss 聊
              <ArrowUpRight className="h-4 w-4" />
            </MotionLink>
          ) : (
            <MotionButton disabled title="暂无岗位链接" className="cursor-not-allowed rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-400" type="button">
              去 Boss 聊
            </MotionButton>
          )}
        </div>
      </motion.div>
    </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
