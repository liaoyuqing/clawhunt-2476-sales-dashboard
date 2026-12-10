import { AppHeader } from "@/components/layout/AppHeader";
import { QueueListView } from "@/components/sales/QueueListView";
import { MOCK_HANDOVERS } from "@/lib/mock/queues-mock";

export default function HandoversPage() {
  return (
    <>
      <AppHeader />
      <QueueListView
        title="待交接"
        description="待接收或待移交的线索与客户，交接完成后由双方确认。"
        basePath="/sales/handovers"
        filters={[{ label: "交接状态", value: "待我处理" }]}
        columns={["交接单", "企业", "移交人", "接收人", "申请时间", "原因"]}
        emptyText="暂无待交接记录"
        rows={MOCK_HANDOVERS.map((handover) => ({
          id: handover.id,
          cells: [
            <span key="id" className="font-mono text-[11.5px] text-slate-500">{handover.id}</span>,
            <span key="company" className="font-medium text-ink-900">{handover.company}</span>,
            handover.from_owner,
            handover.to_owner,
            <span key="at" className="tabular-nums text-slate-600">{handover.requested_at}</span>,
            handover.reason,
          ],
        }))}
      />
    </>
  );
}

