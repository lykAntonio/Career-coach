"use client";

import { useState } from "react";
import { ClipboardCheck, SearchCheck } from "lucide-react";

export function JDAnalysisForm() {
  const [jd, setJd] = useState("");

  return (
    <section id="jd-analysis" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold text-indigo-600">JD 决策</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">第二步：粘贴目标岗位 JD，判断是否值得投</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            第一阶段先用 mock 展示匹配逻辑，代码已预留 `/api/job-match` 和 `/api/jd-analysis` 的后续接入位置。
          </p>
        </div>
        <div className="glass-card rounded-[2rem] p-5 sm:p-7">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">目标岗位 JD</span>
            <textarea
              value={jd}
              onChange={(event) => setJd(event.target.value)}
              placeholder="粘贴岗位职责、任职要求、薪资城市等信息，后续可接入 JD 分析接口。"
              className="mt-2 min-h-44 w-full resize-y rounded-3xl border border-slate-200 bg-white/80 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
            />
          </label>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex items-center gap-2 text-sm text-slate-500">
              <ClipboardCheck className="h-4 w-4 text-indigo-500" />
              已预留后续接口：/api/job-match、/api/jd-analysis
            </span>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5"
            >
              <SearchCheck className="h-4 w-4" />
              查看模拟匹配
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
