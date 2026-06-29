"use client";

import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { defaultJobFilters, type JobFilters as JobFilterState } from "@/lib/jobs";
import { MotionButton } from "@/components/ui/MotionButton";

type JobFiltersProps = {
  filters: JobFilterState;
  onChange: (filters: JobFilterState) => void;
};

const cityOptions = ["全部城市", "北京", "上海", "深圳", "广州", "杭州", "成都", "武汉", "南京", "苏州", "其他"];
const salaryOptions = ["全部薪资", "10K以下", "10-15K", "15-25K", "25-40K", "40K以上"];
const experienceOptions = ["全部经验", "不限", "1年以内", "1-3年", "3-5年", "5-10年"];
const educationOptions = ["全部学历", "大专", "本科", "硕士", "不限"];
const directionOptions = ["全部方向", "AI Agent", "大模型应用", "AIGC 内容", "教育 AI", "营销 AI", "B端 AI SaaS", "AI 对话客服", "AI 平台模型评测", "具身智能"];
const barrierOptions = ["全部", "技术要求低", "需懂AI基础", "技术要求高"];
const friendlinessOptions = ["全部", "转行友好", "转行中等", "转行较难"];
const priorityOptions = ["全部", "优先看", "可以投", "谨慎投", "不优先"];
const sortOptions = ["综合推荐", "薪资从高到低", "转行友好优先", "技术门槛从低到高", "岗位难度从低到高"];

function SelectControl({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-slate-500">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-white/80 px-3 text-sm text-slate-700 outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

export function JobFilters({ filters, onChange }: JobFiltersProps) {
  const [showGuide, setShowGuide] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function update<K extends keyof JobFilterState>(key: K, value: JobFilterState[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/88 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
            <SlidersHorizontal className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-slate-950">岗位筛选</p>
            <p className="mt-1 text-sm text-slate-500">按城市、薪资、经验、方向和投递优先级快速缩小范围。</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <MotionButton
            type="button"
            onClick={() => setShowGuide(true)}
            className="inline-flex h-9 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 px-3 text-sm font-semibold text-indigo-700 transition hover:-translate-y-0.5"
          >
            标签说明
          </MotionButton>
          <MotionButton
            type="button"
            onClick={() => onChange(defaultJobFilters)}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3 text-sm font-semibold text-slate-600 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-700"
          >
            <RotateCcw className="h-4 w-4" />
            重置筛选
          </MotionButton>
        </div>
      </div>

      <label className="mt-4 block">
        <span className="text-xs font-semibold text-slate-500">搜索</span>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={filters.search}
            onChange={(event) => update("search", event.target.value)}
            placeholder="搜索岗位、公司、城市、技能、方向"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white/80 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
          />
        </div>
      </label>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <SelectControl label="城市" value={filters.city} options={cityOptions} onChange={(value) => update("city", value)} />
        <SelectControl label="薪资" value={filters.salary} options={salaryOptions} onChange={(value) => update("salary", value)} />
        <SelectControl label="经验" value={filters.experience} options={experienceOptions} onChange={(value) => update("experience", value)} />
        <SelectControl label="学历" value={filters.education} options={educationOptions} onChange={(value) => update("education", value)} />
        <SelectControl label="岗位方向" value={filters.direction} options={directionOptions} onChange={(value) => update("direction", value)} />
        <SelectControl label="技术门槛" value={filters.technicalBarrier} options={barrierOptions} onChange={(value) => update("technicalBarrier", value)} />
        <SelectControl label="转行友好度" value={filters.friendliness} options={friendlinessOptions} onChange={(value) => update("friendliness", value)} />
        <SelectControl label="推荐等级" value={filters.priority} options={priorityOptions} onChange={(value) => update("priority", value)} />
        <div className="sm:col-span-2">
          <SelectControl label="排序" value={filters.sort} options={sortOptions} onChange={(value) => update("sort", value)} />
        </div>
      </div>

      {mounted
        ? createPortal(
        <AnimatePresence>
          {showGuide ? (
            <motion.div
              className="fixed inset-0 z-[120] bg-slate-950/35 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
          <motion.div
            className="mx-auto mt-20 max-w-3xl rounded-[2rem] border border-slate-200/80 bg-white/95 p-6 shadow-[0_28px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-indigo-600">标签说明</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">这些标签是什么意思</h3>
              </div>
              <MotionButton type="button" onClick={() => setShowGuide(false)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600">
                关闭
              </MotionButton>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                ["推荐等级", ["优先看：岗位基础条件更适合转行者优先投递", "可以投：岗位要求中等，优化简历后可以尝试", "谨慎投：岗位要求较高，需要补项目或经验", "不优先：技术或经验门槛较高，不建议优先投"]],
                ["转行友好度", ["转行友好：年限、技术、经验要求相对友好", "转行中等：可以投，但需要简历和作品集支撑", "转行较难：要求较高，适合作为冲刺岗位"]],
                ["技术要求", ["技术要求低：偏业务和产品，不强制代码", "需懂AI基础：需要理解大模型、Agent、Prompt等概念", "技术要求高：可能要求算法、代码或平台经验"]],
                ["代码要求", ["不强制代码：不要求写代码", "会代码加分：懂 Python / SQL / API 更有优势", "需要写代码：岗位明确要求代码能力"]],
                ["作品集", ["建议带作品：准备一个 AI 项目会明显加分", "必备作品集：岗位更看重实际 AI 产品案例", "作品非必需：JD 没有明显作品要求"]],
              ].map(([title, items]) => (
                <div key={title as string} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">{title as string}</p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                    {(items as string[]).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )
        : null}
    </div>
  );
}
