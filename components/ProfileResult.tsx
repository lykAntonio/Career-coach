"use client";

import { motion } from "framer-motion";
import { AlertCircle, BriefcaseBusiness, CheckCircle2, MapPin, Target, UserRound } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { SkillBar } from "@/components/SkillBar";
import { normalizeList, TagList } from "@/components/TagList";
import { type UserProfile } from "@/lib/mock-data";

type ProfileResultProps = {
  profile: UserProfile;
  raw?: unknown;
  parseError?: string;
  source?: string;
};

function scoreFrom(list: string[] | string | undefined, base: number) {
  const count = normalizeList(list).length;
  return Math.min(92, base + count * 8);
}

function ListBlock({
  title,
  items,
  tone,
}: {
  title: string;
  items?: string[] | string;
  tone: "emerald" | "rose" | "indigo" | "amber";
}) {
  const list = normalizeList(items);
  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/88 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl">
      <p className="font-semibold text-slate-950">{title}</p>
      <ul className="mt-4 space-y-3">
        {list.length ? (
          list.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
              {tone === "rose" ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              )}
              <span>{item}</span>
            </li>
          ))
        ) : (
          <li className="text-sm text-slate-400">暂无</li>
        )}
      </ul>
    </div>
  );
}

export function ProfileResult({ profile, raw, parseError, source }: ProfileResultProps) {
  return (
    <motion.section
      id="profile-result"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-600">画像结果</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">你的 AI 产品经理转型画像</h2>
        </div>
        <span className="w-fit rounded-full border border-slate-200 bg-white/88 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
          {source === "mock" ? "示例数据预览" : "Coze Workflow 返回"}
          {profile.status ? `｜${String(profile.status)}` : ""}
        </span>
      </div>

      {parseError ? (
        <div className="mb-5 rounded-[1.5rem] border border-amber-200 bg-amber-50/80 p-5 text-sm leading-6 text-amber-800">
          JSON 解析失败：{parseError}。下方已保留原始内容，便于你调整 Coze 输出字段。
        </div>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-4">
        <MetricCard label="用户类型" value={String(profile.user_type ?? "待识别")} hint={String(profile.background_summary ?? "暂无背景摘要")} icon={UserRound} tone="indigo" />
        <MetricCard label="工作年限" value={String(profile.work_years ?? "未知")} hint={`${profile.current_industry ?? "行业未知"}｜${profile.current_role ?? "角色未知"}`} icon={BriefcaseBusiness} tone="blue" />
        <MetricCard label="目标城市" value={String(profile.target_city ?? "上海")} hint={`期望薪资 ${profile.target_salary ?? "20k"}`} icon={MapPin} tone="emerald" />
        <MetricCard label="目标方向" value={String(profile.target_direction ?? "AI 产品经理")} hint="用于岗位匹配和简历关键词校准" icon={Target} tone="amber" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-3xl border border-slate-200/80 bg-white/88 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl">
          <p className="font-semibold text-slate-950">推荐方向</p>
          <div className="mt-4">
            <TagList items={profile.recommended_directions} tone="emerald" />
          </div>
          <p className="mt-6 font-semibold text-slate-950">不建议优先投递</p>
          <div className="mt-4">
            <TagList items={profile.not_recommended_directions} tone="rose" />
          </div>
          <p className="mt-6 font-semibold text-slate-950">适合岗位关键词</p>
          <div className="mt-4">
            <TagList items={profile.suitable_job_keywords} tone="indigo" />
          </div>
          <p className="mt-6 font-semibold text-slate-950">风险关键词</p>
          <div className="mt-4">
            <TagList items={profile.risky_job_keywords} tone="amber" />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white/88 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl">
          <p className="font-semibold text-slate-950">能力进度条</p>
          <div className="mt-5 space-y-5">
            <SkillBar label="产品能力" value={scoreFrom(profile.product_skills, 48)} tone="indigo" />
            <SkillBar label="AI 应用理解" value={scoreFrom(profile.ai_skills, 42)} tone="indigo" />
            <SkillBar label="技术沟通" value={scoreFrom(profile.technical_skills, 34)} tone="indigo" />
            <SkillBar label="业务迁移能力" value={scoreFrom(profile.business_skills, 52)} tone="emerald" />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700">产品技能</p>
              <TagList items={profile.product_skills} tone="slate" />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700">AI 技能</p>
              <TagList items={profile.ai_skills} tone="slate" />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700">技术技能</p>
              <TagList items={profile.technical_skills} tone="slate" />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700">业务技能</p>
              <TagList items={profile.business_skills} tone="slate" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <ListBlock title="核心优势" items={profile.transferable_strengths} tone="emerald" />
        <ListBlock title="主要短板" items={profile.weaknesses} tone="rose" />
        <ListBlock title="项目经历" items={profile.project_experience} tone="indigo" />
        <ListBlock title="简历优化重点" items={profile.resume_optimization_focus} tone="amber" />
        <ListBlock title="作品集建议" items={profile.portfolio_suggestions} tone="indigo" />
        <ListBlock title="下一步行动" items={profile.next_actions} tone="amber" />
      </div>

      {parseError || raw ? (
        <details className="mt-5 rounded-[1.5rem] border border-slate-200 bg-white/70 p-5 text-sm text-slate-600 shadow-soft backdrop-blur-xl">
          <summary className="cursor-pointer font-semibold text-slate-900">查看原始返回</summary>
          <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-4 text-xs leading-6 text-slate-100">
            {JSON.stringify(raw ?? profile.background_summary, null, 2)}
          </pre>
        </details>
      ) : null}
    </motion.section>
  );
}
