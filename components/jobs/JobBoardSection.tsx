"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, BriefcaseBusiness, Loader2, Sparkles } from "lucide-react";
import { JobCard } from "@/components/jobs/JobCard";
import { JobCompareDrawer } from "@/components/jobs/JobCompareDrawer";
import { JobDetailDialog } from "@/components/jobs/JobDetailDialog";
import { JobFilters } from "@/components/jobs/JobFilters";
import { JobStats } from "@/components/jobs/JobStats";
import { type UserProfile } from "@/lib/mock-data";
import { defaultJobFilters, fetchJobs, filterJobs, getPersonalizedJobHint, mockJobs, sortJobs, type Job, type JobFilters as JobFilterState } from "@/lib/jobs";
import { MotionButton } from "@/components/ui/MotionButton";

type JobBoardSectionProps = {
  profile?: UserProfile;
};

export function JobBoardSection({ profile }: JobBoardSectionProps) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filters, setFilters] = useState<JobFilterState>(defaultJobFilters);
  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [compareJobs, setCompareJobs] = useState<Job[]>([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    let active = true;
    fetchJobs()
      .then((data) => {
        if (!active) return;
        setJobs(data);
        setError("");
      })
      .catch(() => {
        if (!active) return;
        setJobs(mockJobs);
        setError("jobs.json 读取失败，当前使用示例岗位数据预览。");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setVisibleCount(6);
  }, [filters]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredJobs = useMemo(() => sortJobs(filterJobs(jobs, filters), filters.sort, profile), [jobs, filters, profile]);
  const visibleJobs = filteredJobs.slice(0, visibleCount);

  function toggleCompare(job: Job) {
    if (compareJobs.some((item) => item.id === job.id)) {
      setCompareJobs((current) => current.filter((item) => item.id !== job.id));
      return;
    }
    if (compareJobs.length >= 3) {
      setToast("最多只能同时对比 3 个岗位。");
      return;
    }
    setCompareJobs((current) => [...current, job]);
  }

  function analyzeMatch() {
    setToast("岗位匹配评分功能正在接入中，当前可先查看岗位详情和原始链接。");
  }

  return (
    <section id="job-board" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-600">岗位库</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">从真实 JD 中筛选值得投的 AI 产品经理岗位</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            支持城市、薪资、经验、方向、技术门槛和投递优先级筛选，并结合你的用户画像标记更值得优先查看的岗位。
          </p>
        </div>
      </div>

      <JobStats jobs={jobs} />

      <div className="mt-5 rounded-[1.5rem] border border-emerald-100 bg-emerald-50/80 p-4 text-sm font-medium text-emerald-800 shadow-sm">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          {getPersonalizedJobHint(profile)}
        </span>
      </div>

      {error ? (
        <div className="mt-5 rounded-[1.5rem] border border-amber-200 bg-amber-50/80 p-4 text-sm font-medium text-amber-800">
          <AlertTriangle className="mr-2 inline h-4 w-4" />
          {error}
        </div>
      ) : null}

      <div className="mt-6">
        <JobFilters filters={filters} onChange={setFilters} />
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
        <span>
          已加载 {Math.min(visibleCount, filteredJobs.length)} / 共 {filteredJobs.length} 个岗位，向下滚动查看更多
        </span>
        {loading ? (
          <span className="inline-flex items-center gap-2 text-indigo-600">
            <Loader2 className="h-4 w-4 animate-spin" />
            正在加载岗位库
          </span>
        ) : null}
      </div>

      {!loading && !filteredJobs.length ? (
        <div className="mt-6 rounded-[2rem] border border-slate-200/80 bg-white/88 p-10 text-center shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl">
          <BriefcaseBusiness className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-4 text-lg font-semibold text-slate-950">没有找到匹配岗位</p>
          <p className="mt-2 text-sm text-slate-500">试试放宽城市、薪资或技术门槛筛选。</p>
        </div>
      ) : null}

      <div id="jobs-grid-top" />
      <motion.div layout className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2 2xl:grid-cols-3">
        <AnimatePresence>
          {visibleJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              profile={profile}
              isCompared={compareJobs.some((item) => item.id === job.id)}
              onViewDetail={setSelectedJob}
              onToggleCompare={toggleCompare}
              onAnalyzeMatch={analyzeMatch}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {visibleCount < filteredJobs.length || visibleCount > 6 ? (
        <div className="mt-8 flex justify-center gap-3">
          {visibleCount < filteredJobs.length ? (
          <MotionButton
            type="button"
            onClick={() => setVisibleCount((count) => count + 6)}
            className="rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
          >
            加载更多
          </MotionButton>
          ) : null}
          {visibleCount > 6 ? (
            <MotionButton
              type="button"
              onClick={() => {
                setVisibleCount(6);
                window.setTimeout(() => document.getElementById("jobs-grid-top")?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
              }}
              className="rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-700"
            >
              收起
            </MotionButton>
          ) : null}
        </div>
      ) : null}

      <JobDetailDialog job={selectedJob} onClose={() => setSelectedJob(null)} onAnalyzeMatch={analyzeMatch} />
      <JobCompareDrawer jobs={compareJobs} onRemove={(jobId) => setCompareJobs((current) => current.filter((job) => job.id !== jobId))} onClear={() => setCompareJobs([])} />

      {toast ? (
        <div className="fixed right-4 top-20 z-[90] rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-700 shadow-2xl backdrop-blur-xl">
          {toast}
        </div>
      ) : null}
    </section>
  );
}
