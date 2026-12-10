import { notFound } from "next/navigation";
import { AppHeader } from "@/components/layout/AppHeader";
import { StatusPill } from "@/components/sales/StatusPill";
import { NavLink } from "@/components/ui/NavLink";
import { formatShortDateTime } from "@/lib/format";
import { findVisit } from "@/lib/mock/queues-mock";

export const dynamic = "force-dynamic";

export default function VisitDetailPage({ params }: { params: { visitId: string } }) {
  const visit = findVisit(decodeURIComponent(params.visitId));
  if (!visit) notFound();

  const details = [
    { label: "参观编号", value: visit.id },
    { label: "到访时间", value: formatShortDateTime(visit.start_time) },
    { label: "企业名称", value: visit.company },
    { label: "联系人", value: visit.contact },
    { label: "参观用途", value: visit.purpose },
    { label: "负责招商", value: visit.owner },
  ];

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-[960px] px-6 pb-10 pt-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="label-caps">参观详情</p>
            <h1 className="mt-1 text-[20px] font-semibold tracking-tight text-ink-900">{visit.company}</h1>
          </div>
          <NavLink href="/sales/visits?date=today" className="text-[12px] text-brand-700 hover:underline focus-ring">
            返回今日参观
          </NavLink>
        </div>

        <div className="card mt-4 p-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <StatusPill status={visit.status} />
            <span className="text-[12px] text-slate-500">招商顾问 {visit.owner}</span>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-x-8 gap-y-3">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-[11px] text-slate-400">{detail.label}</dt>
                <dd className="mt-0.5 text-[13px] text-ink-900">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="card mt-4 p-5">
          <h2 className="text-[13px] font-semibold text-ink-800">接待要点</h2>
          <ul className="mt-2 space-y-1.5 text-[12.5px] text-slate-600">
            <li>· 提前 15 分钟确认会议室与访客登记信息。</li>
            <li>· 带看路线：一层前台、共享会议室、目标楼层、路演厅。</li>
            <li>· 到访结束后当日补录跟进记录，并确认下一步时间。</li>
          </ul>
        </div>
      </main>
    </>
  );
}

