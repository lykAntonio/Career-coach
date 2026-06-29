import { cn } from "@/lib/utils";

type TagListProps = {
  items?: string[] | string;
  tone?: "indigo" | "emerald" | "amber" | "rose" | "blue" | "slate";
};

const styles = {
  indigo: "border-slate-200 bg-slate-50 text-slate-600",
  emerald: "border-emerald-100 bg-emerald-50 text-emerald-700",
  amber: "border-amber-100 bg-amber-50 text-amber-700",
  rose: "border-rose-100 bg-rose-50 text-rose-700",
  blue: "border-slate-200 bg-slate-50 text-slate-600",
  slate: "border-slate-200 bg-slate-50 text-slate-600",
};

export function normalizeList(items?: string[] | string) {
  if (!items) return [];
  if (Array.isArray(items)) return items.filter(Boolean);
  return items
    .split(/[、,，;\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function TagList({ items, tone = "indigo" }: TagListProps) {
  const list = normalizeList(items);
  if (!list.length) return <span className="text-sm text-slate-400">暂无</span>;

  return (
    <div className="flex flex-wrap gap-2">
      {list.map((item) => (
        <span key={item} className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", styles[tone])}>
          {item}
        </span>
      ))}
    </div>
  );
}
