import { Bot, FileSearch, Gauge, ListChecks, PenLine, Workflow } from "lucide-react";

const highlights = [
  { title: "求职画像生成", icon: Bot, text: "把简历、背景、目标方向转成清晰的求职画像。" },
  { title: "JD 解析", icon: FileSearch, text: "从职责和要求中拆出技能、场景、风险与优先级。" },
  { title: "岗位匹配评分", icon: Gauge, text: "用匹配度、推荐等级、风险点辅助判断是否值得投。" },
  { title: "简历优化", icon: PenLine, text: "把经历改写为产品能力、AI 项目和业务结果证据。" },
  { title: "面试准备", icon: ListChecks, text: "覆盖 HR、业务、AI 专业和项目深挖问题。" },
  { title: "智能求职流程", icon: Workflow, text: "把岗位筛选、画像生成、匹配分析和行动建议串成连续流程。" },
];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold text-indigo-600">功能展示</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">AI 求职助手能帮你完成哪些关键动作</h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          对外展示岗位筛选、求职画像、JD 匹配、简历优化和面试准备等核心功能，让访客快速理解产品能力与使用场景。
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-[1.5rem] border border-white/70 bg-white/72 p-5 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-glow">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 text-indigo-600">
              <item.icon className="h-5 w-5" />
            </span>
            <p className="mt-5 font-semibold text-slate-950">{item.title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
