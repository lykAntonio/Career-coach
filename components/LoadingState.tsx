import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";

export function LoadingState() {
  const steps = ["正在提取行业背景", "正在识别可迁移能力", "正在匹配岗位方向", "正在生成简历优化建议"];

  return (
    <div className="rounded-[1.5rem] border border-indigo-100 bg-white/80 p-5 text-indigo-700 shadow-soft backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-indigo-50 shadow-sm">
          <motion.span
            className="absolute inset-0 rounded-2xl bg-indigo-200/50"
            animate={{ scale: [1, 1.28, 1], opacity: [0.35, 0, 0.35] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <Sparkles className="relative h-5 w-5" />
        </span>
        <div>
          <p className="font-semibold">AI 正在生成你的求职画像...</p>
          <p className="mt-1 text-sm text-indigo-600">正在调用 Coze 工作流，并整理为可投递决策信息。</p>
        </div>
      </div>
      <div className="mt-5 grid gap-3">
        {steps.map((step, index) => (
          <motion.div
            key={step}
            className="flex items-center gap-3 rounded-2xl bg-indigo-50/70 px-3 py-2 text-sm text-indigo-700"
            initial={{ opacity: 0.45 }}
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.4, delay: index * 0.18, repeat: Infinity }}
          >
            <CheckCircle2 className="h-4 w-4" />
            {step}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
