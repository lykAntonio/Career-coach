"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, CheckCircle2, ClipboardList } from "lucide-react";
import { mockMatchResult } from "@/lib/mock-data";

function Column({ title, items, tone }: { title: string; items: string[]; tone: "emerald" | "amber" | "indigo" }) {
  const iconClass = tone === "emerald" ? "text-emerald-500" : tone === "amber" ? "text-amber-500" : "text-indigo-500";
  return (
    <div className="rounded-[1.5rem] border border-white/70 bg-white/72 p-5 shadow-soft backdrop-blur-xl">
      <p className="font-semibold text-slate-950">{title}</p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
            {tone === "amber" ? <AlertTriangle className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} /> : <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} />}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MatchResult() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 42;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      setScore(Math.round(mockMatchResult.score * progress));
      if (progress >= 1) window.clearInterval(timer);
    }, 22);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="glass-card rounded-[2rem] p-5 sm:p-7">
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">岗位匹配结果</p>
              <ClipboardList className="h-5 w-5 text-emerald-300" />
            </div>
            <p className="mt-5 text-6xl font-semibold tracking-tight">{score}</p>
            <p className="mt-2 text-sm text-slate-400">/ 100</p>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300"
                initial={{ width: "0%" }}
                animate={{ width: `${mockMatchResult.score}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
            <p className="mt-6 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-emerald-100">
              推荐等级：{mockMatchResult.level}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Column title="适合原因" items={mockMatchResult.reasons} tone="emerald" />
            <Column title="风险点" items={mockMatchResult.risks} tone="amber" />
            <Column title="简历优化重点" items={mockMatchResult.resumeFocus} tone="indigo" />
            <Column title="下一步行动" items={mockMatchResult.nextActions} tone="emerald" />
          </div>
        </div>
        <div className="mt-5 flex items-center justify-end">
          <a href="#interview" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
            继续准备面试
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
