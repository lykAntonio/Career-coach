export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 rounded-[1.5rem] border border-white/70 bg-white/60 px-5 py-4 text-sm text-slate-500 shadow-sm backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <span>AI PM Career Agent</span>
        <span>Coze Token 仅在服务端读取，前端通过本地 API 安全转发。</span>
      </div>
    </footer>
  );
}
