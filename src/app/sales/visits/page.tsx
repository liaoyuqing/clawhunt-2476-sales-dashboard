import { AppHeader } from "@/components/layout/AppHeader";
import { QueueListView } from "@/components/sales/QueueListView";
import { NavLink } from "@/components/ui/NavLink";
import { StatusPill } from "@/components/sales/StatusPill";
import { formatClock } from "@/lib/format";
import { MOCK_VISITS } from "@/lib/mock/dashboard-mock";

type SearchParams = Record<string, string | string[] | undefined>;

export default function VisitsPage({ searchParams }: { searchParams: SearchParams }) {
  const todayOnly = searchParams.date === "today";
  const rows = MOCK_VISITS;

  return (
    <>
      <AppHeader />
      <QueueListView
        title="参观安排"
        description="会员企业到访安排，点击企业名称打开参观详情。"
        basePath="/sales/visits"
        filters={todayOnly ? [{ label: "日期", value: "今日" }] : []}
        columns={["时间", "企业", "状态", "联系人", "参观用途", "负责招商", "详情"]}
        emptyText="今日暂无参观安排"
        rows={rows.map((visit) => ({
          id: visit.id,
          cells: [
            <span key="time" className="tabular-nums font-medium">{formatClock(visit.start_time)}</span>,
            <NavLink key="company" href={"/sales/visits/" + encodeURIComponent(visit.id)} className="font-medium text-ink-900 hover:text-brand-700 focus-ring">
              {visit.company}
            </NavLink>,
            <StatusPill key="status" status={visit.status} />,
            visit.contact,
            visit.purpose,
            visit.owner,
            <NavLink key="detail" href={"/sales/visits/" + encodeURIComponent(visit.id)} className="text-[11.5px] text-brand-700 hover:underline focus-ring">
              打开
            </NavLink>,
          ],
        }))}
      />
    </>
  );
}
