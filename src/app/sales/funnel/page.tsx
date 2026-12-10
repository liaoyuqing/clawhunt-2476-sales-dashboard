import { AppHeader } from "@/components/layout/AppHeader";
import { ScrollToStage } from "@/components/sales/ScrollToStage";
import { NavLink } from "@/components/ui/NavLink";
import { formatCount } from "@/lib/format";
import { MOCK_FUNNEL } from "@/lib/mock/dashboard-mock";
import { MOCK_LEADS } from "@/lib/mock/queues-mock";

type SearchParams = Record<string, string | string[] | undefined>;

const LEAD_STAGE_BY_FUNNEL: Record<string, string> = {
  new: "新线索",
  contacted: "已联系",
  qualified: "意向确认",
  visited: "已到访",
  proposal: "方案洽谈",
  won: "已签约",
};

export default function FunnelBoardPage({ searchParams }: { searchParams: SearchParams }) {
  const stageParam = typeof searchParams.stage === "string" ? searchParams.stage : undefined;
  const focused = MOCK_FUNNEL.find((stage) => stage.stage === stageParam);

  return (
    <>
      <AppHeader />
      <ScrollToStage stage={focused?.stage} />
      <main className="mx-auto w-full max-w-[1680px] px-6 pb-8 pt-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="label-caps">漏斗看板</p>
            <h1 className="mt-1 text-[20px] font-semibold tracking-tight text-ink-900">线索漏斗看板</h1>
            <p className="mt-1 text-[12px] text-slate-500">按阶段聚合在跟企业，点击工作台漏斗图会定位到对应列。</p>
          </div>
          <NavLink href="/sales" className="text-[12px] text-brand-700 hover:underline focus-ring">
            返回工作台
          </NavLink>
        </div>

        {focused ? (
          <p data-testid="funnel-focus-note" className="mt-3 inline-flex rounded-full border border-brand-500/25 bg-brand-50 px-2.5 py-1 text-[11px] text-brand-700">
            已定位到阶段：{focused.label}（{formatCount(focused.count)} 家）
          </p>
        ) : null}

        <div className="mt-4 overflow-x-auto pb-2">
          <div className="grid min-w-[1080px] grid-cols-6 gap-3">
            {MOCK_FUNNEL.map((stage) => {
              const isFocused = stage.stage === focused?.stage;
              const leads = MOCK_LEADS.filter((lead) => lead.stage === LEAD_STAGE_BY_FUNNEL[stage.stage]);
              return (
                <section
                  key={stage.stage}
                  id={"stage-" + stage.stage}
                  data-testid={"funnel-column-" + stage.stage}
                  className={
                    "rounded-xl border p-3 " +
                    (isFocused
                      ? "border-brand-500 bg-brand-50/50 ring-2 ring-brand-500/25"
                      : "border-slate-200 bg-white shadow-card")
                  }
                >
                  <header className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h2 className="text-[12.5px] font-medium text-ink-800">{stage.label}</h2>
                    <span className="text-[12px] font-medium tabular-nums text-slate-500">{formatCount(stage.count)}</span>
                  </header>
                  <div className="mt-2 space-y-1.5">
                    {leads.map((lead) => (
                      <div key={lead.id} className="rounded-lg border border-slate-200 bg-white px-2 py-1.5">
                        <p className="truncate text-[11.5px] font-medium text-ink-900">{lead.company}</p>
                        <p className="mt-0.5 text-[10.5px] text-slate-400">
                          {lead.owner} · {lead.last_follow_up}
                        </p>
                      </div>
                    ))}
                    {leads.length === 0 ? (
                      <p className="rounded-lg border border-dashed border-slate-200 px-2 py-3 text-center text-[11px] text-slate-400">
                        本列暂无展示明细
                      </p>
                    ) : null}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}

