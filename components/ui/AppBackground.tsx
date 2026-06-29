import { BriefcaseBusiness, FileSearch, Sparkles } from "lucide-react";

export function AppBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f8fbff]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(124,58,237,0.12),transparent_28%),radial-gradient(circle_at_32%_0%,rgba(79,70,229,0.10),transparent_24%),radial-gradient(circle_at_88%_86%,rgba(6,182,212,0.10),transparent_28%),radial-gradient(circle_at_70%_100%,rgba(16,185,129,0.08),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.9),rgba(248,250,252,0.96))]" />
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(79,70,229,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.10)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="absolute -left-28 top-20 h-80 w-80 rounded-full bg-violet-300/22 blur-3xl" />
      <div className="absolute right-[-8rem] top-48 h-96 w-96 rounded-full bg-cyan-200/22 blur-3xl" />
      <div className="absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-200/18 blur-3xl" />
      <Sparkles className="absolute left-[7%] top-[18%] h-8 w-8 text-indigo-200/70" />
      <FileSearch className="absolute right-[12%] top-[28%] h-9 w-9 text-cyan-200/70" />
      <BriefcaseBusiness className="absolute bottom-[18%] left-[10%] h-10 w-10 text-violet-200/60" />
      <svg className="absolute right-[18%] top-[16%] h-40 w-72 text-indigo-200/40" viewBox="0 0 288 160" fill="none">
        <path d="M8 120C72 16 128 144 184 48C216 -8 248 32 280 12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="8" cy="120" r="4" fill="currentColor" />
        <circle cx="184" cy="48" r="4" fill="currentColor" />
        <circle cx="280" cy="12" r="4" fill="currentColor" />
      </svg>
    </div>
  );
}
