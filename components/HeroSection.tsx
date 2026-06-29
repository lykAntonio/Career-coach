"use client";

import { ArrowRight, CheckCircle2, FileSearch, Sparkles, TrendingUp } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { TagList } from "@/components/TagList";
import { MotionLink } from "@/components/ui/MotionButton";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/72 px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4" />
            基于真实 JD 的 AI 产品经理求职决策台
          </div>
          <h1 className="mt-7 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            用真实岗位数据，帮你判断适合投什么 AI 产品经理岗位
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            基于 AI 产品经理岗位 JD 和个人背景，生成求职画像、岗位匹配度、简历优化建议和面试准备方案。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MotionLink
              href="#profile"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
            >
              开始生成求职画像
              <ArrowRight className="h-4 w-4" />
            </MotionLink>
            <MotionLink
              href="#profile-result"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-700"
            >
              查看示例报告
              <FileSearch className="h-4 w-4" />
            </MotionLink>
          </div>
          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {["画像生成", "JD 匹配", "面试准备"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-4 sm:p-6">
          <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">岗位匹配预览</p>
                <p className="mt-2 text-5xl font-semibold tracking-tight">78%</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <TrendingUp className="h-6 w-6 text-emerald-300" />
              </div>
            </div>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300" />
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <MetricCard label="推荐方向" value="3 个" hint="教育 AI / 营销 AI / AI Agent" tone="indigo" />
            <MetricCard label="当前短板" value="AI 项目" hint="AI 项目经验不足，需要作品集补强" tone="rose" />
          </div>
          <div className="mt-4 rounded-[1.5rem] border border-white/70 bg-white/72 p-5 shadow-soft backdrop-blur-xl">
            <p className="text-sm font-semibold text-slate-950">下一步</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">补充作品集项目，把运营经验翻译成产品能力证据。</p>
            <div className="mt-4">
              <TagList items={["教育 AI", "营销 AI", "AI Agent"]} tone="emerald" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
