"use client";

import { ArrowUpRight, BarChart3, GitCompareArrows, GraduationCap, MapPin, Sparkles, Timer } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  type Job,
  buildCoreTags,
  buildExtraTags,
  formatEducation,
  formatExperience,
  formatLocation,
  formatSalaryDisplay,
  getJobMatchBadges,
  getReadableTagLabel,
} from "@/lib/jobs";
import { type UserProfile } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Badge, statusTone } from "@/components/ui/Badge";
import { MotionButton, MotionLink } from "@/components/ui/MotionButton";

type JobCardProps = {
  job: Job;
  profile?: UserProfile;
  isCompared: boolean;
  onViewDetail: (job: Job) => void;
  onToggleCompare: (job: Job) => void;
  onAnalyzeMatch: () => void;
};

function cutText(text?: string) {
  const value = text || "暂无岗位描述";
  const lines = value.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  return lines.slice(0, 2).join(" ");
}

export function JobCard({ job, profile, isCompared, onViewDetail, onToggleCompare, onAnalyzeMatch }: JobCardProps) {
  const [showAllTags, setShowAllTags] = useState(false);
  const locationText = formatLocation(job.city, job.district);
  const educationText = formatEducation(job.education);
  const experienceText = formatExperience(job.experience);
  const metaItems = [
    locationText ? { icon: MapPin, text: locationText, iconClass: "text-indigo-500" } : null,
    educationText ? { icon: GraduationCap, text: educationText, iconClass: "text-slate-400" } : null,
    experienceText ? { icon: Timer, text: experienceText, iconClass: "text-slate-400" } : null,
  ].filter(Boolean) as Array<{ icon: typeof MapPin; text: string; iconClass: string }>;
  const coreTags = buildCoreTags(job);
  const extraTags = buildExtraTags(job);
  const allTags = [...coreTags, ...extraTags].filter(Boolean);
  const visibleTags = showAllTags ? allTags : allTags.slice(0, 5);
  const matchBadges = getJobMatchBadges(job, profile);
  const hasUrl = Boolean(job.job_url);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white/88 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl transition-colors hover:border-indigo-200 hover:shadow-[0_24px_70px_rgba(79,70,229,0.16)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[18px] font-bold tracking-tight text-slate-950">{job.job_title || "未填写岗位名称"}</h3>
          <p className="mt-1.5 truncate text-sm text-slate-500">{job.company_name || "公司未填写"}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Badge tone={statusTone(getReadableTagLabel("base_application_priority", job.base_application_priority))} className="h-7 font-semibold">
            {getReadableTagLabel("base_application_priority", job.base_application_priority)}
          </Badge>
          <Badge tone={statusTone(getReadableTagLabel("career_change_friendliness", job.career_change_friendliness))} className="h-7 font-semibold">
            {getReadableTagLabel("career_change_friendliness", job.career_change_friendliness)}
          </Badge>
        </div>
      </div>

      {metaItems.length ? (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-500">
          {metaItems.map((item) => (
            <span key={item.text} className="inline-flex min-w-0 items-center gap-1.5">
              <item.icon className={cn("h-4 w-4", item.iconClass)} />
              <span className="truncate">{item.text}</span>
            </span>
          ))}
        </div>
      ) : null}

      <p className="mt-3 truncate text-2xl font-black tracking-tight text-indigo-600">{formatSalaryDisplay(job.salary_range)}</p>

      {matchBadges.length ? (
        <div className="mt-3 flex min-h-7 flex-wrap gap-1.5">
          {matchBadges.slice(0, 3).map((badge) => (
            <span key={badge} className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" />
              {badge}
            </span>
          ))}
        </div>
      ) : null}

      <motion.div className="mt-3 flex min-h-[2rem] flex-wrap gap-2" layout>
        <AnimatePresence initial={false}>
          {visibleTags.map((tag) => (
            <motion.span
              key={tag}
              layout
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
            >
              {tag}
            </motion.span>
          ))}
        </AnimatePresence>
      </motion.div>
      {allTags.length > 5 ? (
        <MotionButton
          type="button"
          onClick={() => setShowAllTags((value) => !value)}
          className="mt-2 w-fit text-xs font-semibold text-indigo-600 hover:text-indigo-800"
        >
          {showAllTags ? "收起标签" : `展开更多 +${allTags.length - 5}`}
        </MotionButton>
      ) : null}

      <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-slate-600">
        <span className="font-semibold text-slate-700">职位描述：</span>
        {cutText(job.job_description)}
      </p>

      <div className="mt-auto grid grid-cols-4 gap-3 border-t border-slate-100 pt-4">
        <MotionButton
          type="button"
          onClick={() => onViewDetail(job)}
          className="h-11 whitespace-nowrap rounded-xl bg-slate-950 px-2 text-sm font-semibold text-white shadow-sm shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          详情
        </MotionButton>
        <MotionButton
          type="button"
          onClick={() => onToggleCompare(job)}
          className={cn(
            "inline-flex h-11 items-center justify-center gap-1 rounded-xl border px-2 text-sm font-semibold whitespace-nowrap transition hover:-translate-y-0.5",
            isCompared ? "border-indigo-200 bg-indigo-50 text-indigo-700" : "border-slate-200 bg-white/80 text-slate-700 hover:border-indigo-200 hover:text-indigo-700",
          )}
        >
          <GitCompareArrows className="h-4 w-4" />
          {isCompared ? "已选" : "对比"}
        </MotionButton>
        {hasUrl ? (
          <MotionLink
            href={job.job_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2 text-xs font-semibold text-emerald-700 whitespace-nowrap transition group-hover:bg-emerald-100 group-hover:shadow-[0_10px_24px_rgba(16,185,129,0.12)] sm:text-sm"
          >
            去 Boss 聊
            <ArrowUpRight className="h-4 w-4" />
          </MotionLink>
        ) : (
          <MotionButton
            type="button"
            disabled
            title="暂无岗位链接"
            className="h-11 cursor-not-allowed whitespace-nowrap rounded-xl border border-slate-200 bg-slate-100 px-2 text-xs font-semibold text-slate-400 sm:text-sm"
          >
            暂无链接
          </MotionButton>
        )}
        <MotionButton
          type="button"
          onClick={onAnalyzeMatch}
          className="inline-flex h-11 items-center justify-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-2 text-xs font-semibold text-amber-700 whitespace-nowrap transition hover:-translate-y-0.5 hover:bg-amber-100 sm:text-sm"
        >
          <BarChart3 className="h-4 w-4" />
          分析匹配
        </MotionButton>
      </div>
    </motion.article>
  );
}
