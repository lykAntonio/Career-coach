import { AlertTriangle, Database } from "lucide-react";

type ErrorStateProps = {
  message: string;
  onUseMock: () => void;
};

export function ErrorState({ message, onUseMock }: ErrorStateProps) {
  return (
    <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50/80 p-5 text-amber-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white shadow-sm">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold">暂时无法获取 Coze 返回</p>
            <p className="mt-1 text-sm leading-6 text-amber-800">{message}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onUseMock}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5"
        >
          <Database className="h-4 w-4" />
          使用示例数据预览
        </button>
      </div>
    </div>
  );
}
