"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const groups = [
  {
    title: "HR 面",
    questions: ["为什么从当前行业转 AI 产品经理？", "你如何证明自己不是只会用 AI 工具？", "期望薪资和城市选择的依据是什么？"],
  },
  {
    title: "业务面",
    questions: ["选一个熟悉业务，说明你会如何设计 AI 化改造方案。", "如何评估 AI 功能是否真的提升业务指标？", "用户不信任 AI 输出时，你会怎么设计产品机制？"],
  },
  {
    title: "AI 产品专业面",
    questions: ["解释 RAG、Agent、Prompt 在产品中的差异和适用场景。", "如何设计一个 AI Agent 的任务拆解和失败兜底？", "你会如何评估大模型输出质量？"],
  },
  {
    title: "项目深挖问题",
    questions: ["你的作品集项目里，用户画像字段为什么这样设计？", "JD 匹配评分如何避免拍脑袋？", "如果 Coze 返回不稳定，你会如何做容错和降级？"],
  },
];

export function InterviewPrep() {
  return (
    <section id="interview" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold text-indigo-600">第三步</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">面试准备问题库</h2>
        <p className="mt-4 text-base leading-7 text-slate-600">围绕转行叙事、业务理解、AI 产品方法和作品集项目，提前准备能落地的回答。</p>
      </div>
      <Accordion.Root type="single" collapsible defaultValue="AI 产品专业面" className="grid gap-4">
        {groups.map((group) => (
          <Accordion.Item key={group.title} value={group.title} className="overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/72 shadow-soft backdrop-blur-xl">
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-semibold text-slate-950">
              <span className="inline-flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <MessageCircleQuestion className="h-5 w-5" />
                </span>
                {group.title}
              </span>
              <ChevronDown className="h-5 w-5 text-slate-400 transition group-data-[state=open]:rotate-180" />
            </Accordion.Trigger>
            <Accordion.Content className="px-5 pb-5 data-[state=closed]:animate-none">
              <div className="grid gap-3 border-t border-slate-100 pt-4">
                {group.questions.map((question) => (
                  <div key={question} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
                    {question}
                  </div>
                ))}
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
