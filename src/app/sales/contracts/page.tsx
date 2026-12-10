import { AppHeader } from "@/components/layout/AppHeader";
import { QueueListView } from "@/components/sales/QueueListView";
import { formatCentsYuan } from "@/lib/format";
import { MOCK_CONTRACTS } from "@/lib/mock/queues-mock";

type SearchParams = Record<string, string | string[] | undefined>;

export default function ContractsPage({ searchParams }: { searchParams: SearchParams }) {
  const expiringOnly = searchParams.expiring === "true";
  const rows = MOCK_CONTRACTS;

  return (
    <>
      <AppHeader />
      <QueueListView
        title="合同签署"
        description="本月进入签署流程的合同，金额按分存储，展示时换算为首年金额。"
        basePath="/sales/contracts"
        filters={expiringOnly ? [{ label: "签署截止", value: "七日内" }] : []}
        columns={["合同编号", "企业", "首年金额", "签署截止", "状态"]}
        emptyText="当前没有待签署合同"
        rows={rows.map((contract) => ({
          id: contract.id,
          cells: [
            <span key="id" className="font-mono text-[11.5px] text-slate-500">{contract.id}</span>,
            <span key="company" className="font-medium text-ink-900">{contract.company}</span>,
            <span key="amount" className="tabular-nums">{formatCentsYuan(contract.amount_cents)}</span>,
            <span key="deadline" className="tabular-nums text-slate-600">{contract.sign_deadline}</span>,
            contract.status,
          ],
        }))}
      />
    </>
  );
}
