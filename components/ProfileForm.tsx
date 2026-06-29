"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FileUp, Loader2, Send, WandSparkles } from "lucide-react";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { mockProfile, type UserProfile } from "@/lib/mock-data";
import { MotionButton } from "@/components/ui/MotionButton";

export type ProfileFormValues = {
  resume_text: string;
  user_background: string;
  target_city: string;
  target_salary: string;
  target_direction: string;
};

type ApiResult = {
  success: boolean;
  user_profile_json?: string;
  summary_text?: string;
  raw?: unknown;
  message?: string;
};

type ProfileFormProps = {
  onProfile: (profile: UserProfile, meta?: { raw?: unknown; parseError?: string; source?: string }) => void;
};

const directions = ["AI 产品经理", "AI Agent 产品经理", "教育 AI 产品经理", "营销 AI 产品经理", "AIGC 产品经理", "B 端 AI 产品经理"];

function parseProfile(result: ApiResult): { profile: UserProfile; parseError?: string; raw?: unknown } {
  const value = result.user_profile_json;
  if (!value) {
    return {
      profile: {
        status: "raw",
        user_type: "未识别结构",
        background_summary: result.summary_text || "Coze 已返回结果，但未识别到 user_profile_json。请查看原始返回内容。",
      },
      raw: result.raw,
      parseError: "未识别到 user_profile_json 字段",
    };
  }

  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    if (typeof parsed === "object" && parsed !== null) {
      return { profile: parsed as UserProfile, raw: result.raw };
    }
    return {
      profile: { status: "text", user_type: "文本结果", background_summary: String(parsed) },
      raw: result.raw,
    };
  } catch (error) {
    return {
      profile: {
        status: "parse_failed",
        user_type: "JSON 解析失败",
        background_summary: value,
      },
      raw: result.raw,
      parseError: error instanceof Error ? error.message : "JSON.parse 失败",
    };
  }
}

export function ProfileForm({ onProfile }: ProfileFormProps) {
  const [values, setValues] = useState<ProfileFormValues>({
    resume_text: "",
    user_background: "",
    target_city: "上海",
    target_salary: "20k",
    target_direction: "AI 产品经理",
  });
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  function update(name: keyof ProfileFormValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setFileName(file?.name ?? "");
  }

  function useMock() {
    onProfile(mockProfile, { source: "mock" });
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.resume_text.trim() && !values.user_background.trim()) {
      setError("请至少填写简历文本或用户背景。");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/user-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as ApiResult;
      if (!response.ok || !result.success) {
        setError(result.message || "画像生成失败，请稍后再试。");
        return;
      }
      const parsed = parseProfile(result);
      onProfile(parsed.profile, {
        raw: parsed.raw,
        parseError: parsed.parseError,
        source: "coze",
      });
    } catch {
      setError("网络请求失败，请检查本地服务或稍后重试。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="profile" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <p className="text-sm font-semibold text-indigo-600">用户画像工作流</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            第一步：生成你的 AI 产品经理求职画像
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            贴入简历或背景描述后，系统会调用 Coze 工作流，输出适合投递方向、可迁移优势、短板、作品集建议和下一步行动。
          </p>
          <div className="mt-8 rounded-[1.5rem] border border-indigo-100 bg-white/70 p-5 shadow-soft backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
                <WandSparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-slate-950">隐私与安全</p>
                <p className="mt-1 text-sm text-slate-500">前端只请求 `/api/user-profile`，Coze Token 不会暴露给浏览器。</p>
              </div>
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          className="glass-card rounded-[2rem] p-5 sm:p-7"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid gap-4">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">简历文本</span>
              <textarea
                value={values.resume_text}
                onChange={(event) => update("resume_text", event.target.value)}
                placeholder="可以粘贴你的简历内容，或简单描述你的工作经历"
                className="mt-2 min-h-36 w-full resize-y rounded-3xl border border-slate-200 bg-white/80 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">用户背景</span>
              <textarea
                value={values.user_background}
                onChange={(event) => update("user_background", event.target.value)}
                placeholder="例如：在线教育 5 年社群运营经验，想转 AI 产品经理，无产品经验"
                className="mt-2 min-h-24 w-full resize-y rounded-3xl border border-slate-200 bg-white/80 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">目标城市</span>
                <input
                  value={values.target_city}
                  onChange={(event) => update("target_city", event.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 text-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">期望薪资</span>
                <input
                  value={values.target_salary}
                  onChange={(event) => update("target_salary", event.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 text-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">目标方向</span>
                <select
                  value={values.target_direction}
                  onChange={(event) => update("target_direction", event.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 text-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
                >
                  {directions.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <input ref={fileRef} type="file" className="hidden" onChange={handleFile} accept=".pdf,.doc,.docx,.txt" />
              <MotionButton
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-700"
              >
                <FileUp className="h-4 w-4" />
                上传简历
              </MotionButton>
              {fileName ? <span className="text-sm text-slate-500">{fileName}</span> : null}
              <MotionButton
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                生成求职画像
              </MotionButton>
            </div>
            {loading ? <LoadingState /> : null}
            {error ? <ErrorState message={error} onUseMock={useMock} /> : null}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
