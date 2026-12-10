import { AppHeader } from "@/components/layout/AppHeader";
import { QueueListView } from "@/components/sales/QueueListView";
import { MOCK_APPROVALS } from "@/lib/mock/queues-mock";

export default function ApprovalsPage() {
  return (
    <>
      <AppHeader />
      <QueueListView
        title="待我审批"
        description="报价与折扣审批单，处理结果会回到对应线索的时间线。"
        basePath="/sales/approvals"
        filters={[{ label: "审批状态", value: "待我处理" }]}
        columns={["审批单", "主题", "企业", "提交人", "提交时间", "折扣"]}
        emptyText="当前没有待我处理的审批单"
        rows={MOCK_APPROVALS.map((approval) => ({
          id: approval.id,
          cells: [
            <span key="id" className="font-mono text-[11.5px] text-slate-500">{approval.id}</span>,
            <span key="title" className="font-medium text-ink-900">{approval.title}</span>,
            approval.company,
            approval.submitted_by,
            <span key="at" className="tabular-nums text-slate-600">{approval.submitted_at}</span>,
            <span key="discount" className="rounded border border-amber-200 bg-amber-50 px-1.5 py-[1px] text-[11px] text-amber-700">{approval.discount}</span>,
          ],
        }))}
      />
    </>
  );
}

