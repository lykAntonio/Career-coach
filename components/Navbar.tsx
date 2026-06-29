import { ArrowRight, BriefcaseBusiness, FileText, Layers3, MessageSquareText, Sparkles } from "lucide-react";
import { MotionLink } from "@/components/ui/MotionButton";

const navItems = [
  { label: "岗位库", href: "#job-board", icon: BriefcaseBusiness },
  { label: "简历优化", href: "#profile-result", icon: FileText },
  { label: "面试准备", href: "#interview", icon: MessageSquareText },
  { label: "功能展示", href: "#portfolio", icon: Layers3 },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/62 shadow-sm backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-glow">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="text-base font-semibold tracking-tight text-slate-950">AI PM Career Agent</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-indigo-700"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </a>
          ))}
        </nav>
        <MotionLink
          href="#profile"
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-indigo-700"
        >
          开始分析
          <ArrowRight className="h-4 w-4" />
        </MotionLink>
      </div>
    </header>
  );
}
