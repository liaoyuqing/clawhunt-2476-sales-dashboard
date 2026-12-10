import { NavLink } from "@/components/ui/NavLink";
import { SectionHeading } from "./SectionHeading";
import { StatusPill } from "./StatusPill";
import { formatClock } from "@/lib/format";
import type { VisitSlot } from "@/lib/types";

interface VisitTimelineProps {
  visits: VisitSlot[];
}

export function VisitTimeline({ visits }: VisitTimelineProps) {
  const ordered = [...visits].sort((a, b) => a.start_time.localeCompare(b.start_time));

  return (
    <section className="card flex h-full min-h-[300px] flex-col p-4" aria-label="今日参观时间线">
      <SectionHeading
        title="今日参观"
        meta={ordered.length + " 场"}
        actions={
          <NavLink href="/sales/visits?date=today" className="text-[11px] text-slate-500 hover:text-brand-600 focus-ring">
            全部参观 ›
          </NavLink>
        }
      />

      {ordered.length === 0 ? (
        <p className="flex flex-1 items-center justify-center text-[12px] text-slate-400">今日暂无参观安排</p>
      ) : (
        <ol className="relative mt-1 flex flex-1 flex-col justify-center gap-0.5 pl-4">
          <span aria-hidden="true" className="absolute left-[6px] top-3 bottom-3 w-px bg-slate-200" />
          {ordered.map((visit) => (
            <li key={visit.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[13px] top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full border border-white bg-brand-500"
              />
              <NavLink
                href={"/sales/visits/" + encodeURIComponent(visit.id)}
                data-testid={"visit-row-" + visit.id}
                className="group flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-slate-50 focus-ring"
              >
                <time
                  dateTime={visit.start_time}
                  className="w-[42px] shrink-0 text-[12px] font-medium tabular-nums text-ink-800"
                >
                  {formatClock(visit.start_time)}
                </time>
                <span className="min-w-0 flex-1 truncate text-[13px] text-ink-900 group-hover:text-brand-700">
                  {visit.company}
                </span>
                <StatusPill status={visit.status} />
              </NavLink>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

