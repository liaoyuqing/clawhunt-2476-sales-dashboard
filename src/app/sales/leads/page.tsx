import { AppHeader } from "@/components/layout/AppHeader";
import { QueueListView } from "@/components/sales/QueueListView";
import { describeLeadFilter, filterLeads, resolveLeadFilters } from "@/lib/lead-filters";
import { MOCK_LEADS } from "@/lib/mock/queues-mock";

type SearchParams = Record<string, string | string[] | undefined>;

export default function LeadsPage({ searchParams }: { searchParams: SearchParams }) {
  const activeFilters = resolveLeadFilters(searchParams);
  const rows = filterLeads(MOCK_LEADS, activeFilters);

  return (
    <>
      <AppHeader />
      <QueueListView
        title="线索列表"
        description="招商顾问负责的会员企业线索，支持按跟进、回收与阶段超时筛选。"
        basePath="/sales/leads"
        filters={activeFilters.map((key) => ({ label: describeLeadFilter(key), value: "是" }))}
        columns={["线索编号", "企业", "联系人", "阶段", "负责人", "最近跟进", "回收节点", "标记"]}
        emptyText="当前筛选条件下没有线索"
        rows={rows.map((lead) => ({
          id: lead.id,
          cells: [
            <span key="id" className="font-mono text-[11.5px] text-slate-500">{lead.id}</span>,
            <span key="company" className="font-medium text-ink-900">{lead.company}</span>,
            lead.contact,
            <span key="stage" className="rounded border border-slate-200 bg-slate-50 px-1.5 py-[1px] text-[11px] text-slate-600">{lead.stage}</span>,
            lead.owner,
            <span key="last" className="tabular-nums text-slate-600">{lead.last_follow_up}</span>,
            <span key="recycle" className="tabular-nums text-slate-600">{lead.recycle_at}</span>,
            <span key="flags" className="flex flex-wrap gap-1">
              {lead.will_recycle_soon ? (
                <span className="rounded-full bg-rose-50 px-2 py-[1px] text-[10.5px] text-rose-600">即将回收</span>
              ) : null}
              {lead.stage_overdue ? (
                <span className="rounded-full bg-amber-50 px-2 py-[1px] text-[10.5px] text-amber-700">阶段超时</span>
              ) : null}
              {lead.follow_up_today ? (
                <span className="rounded-full bg-brand-50 px-2 py-[1px] text-[10.5px] text-brand-700">今日跟进</span>
              ) : null}
            </span>,
          ],
        }))}
      />
    </>
  );
}

