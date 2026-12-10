import Link from "next/link";

const NAV_ITEMS = [
  { href: "/sales", label: "工作台", active: true },
  { href: "/sales/leads", label: "线索" },
  { href: "/sales/visits?date=today", label: "参观" },
  { href: "/sales/funnel", label: "漏斗看板" },
  { href: "/sales/contracts?expiring=true", label: "合同" },
];

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/60 bg-ink-900 text-white">
      <div className="mx-auto flex h-14 w-full max-w-[1680px] items-center gap-6 px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-500 text-[13px] font-semibold">
            会
          </span>
          <span className="text-[14px] font-semibold tracking-wide">会员空间平台</span>
          <span className="hidden text-[12px] text-slate-400 sm:inline">招商工作台</span>
        </div>

        <nav aria-label="主导航" className="flex items-center gap-1 text-[13px]">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                "rounded-md px-2.5 py-1.5 transition " +
                (item.active
                  ? "bg-white/10 font-medium text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white")
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 text-[12px]">
          <span className="rounded-full border border-white/15 px-2.5 py-1 text-slate-200">数据范围：本人</span>
          <span className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-[12px] font-medium">林</span>
            <span className="text-slate-200">林澈 · 招商一组</span>
          </span>
        </div>
      </div>
    </header>
  );
}

