"use client";

import { Card, Timeline, TimelineItem } from "tdesign-react";
import { NavLink } from "@/components/ui/NavLink";
import { SectionHeading } from "./SectionHeading";
import { StatusPill } from "./StatusPill";
import { formatClock } from "@/lib/format";
import type { VisitSlot } from "@/lib/types";

interface VisitTimelineProps {
  visits: VisitSlot[];
}

const BODY_STYLE = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: "12px 16px 14px",
} as const;

export function VisitTimeline({ visits }: VisitTimelineProps) {
  const ordered = [...visits].sort((a, b) => a.start_time.localeCompare(b.start_time));

  return (
    <section aria-label="今日参观时间线" className="h-full">
      <Card
        bordered
        className="flex h-full min-h-[300px] flex-col rounded-xl shadow-card"
        bodyStyle={{ ...BODY_STYLE }}
      >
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
        <Timeline className="mt-2 flex-1">
          {ordered.map((visit) => (
            <TimelineItem
              key={visit.id}
              dotColor="var(--td-brand-color)"
              content={
                <NavLink
                  href={"/sales/visits/" + encodeURIComponent(visit.id)}
                  data-testid={"visit-row-" + visit.id}
                  className="group flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-slate-50 focus-ring"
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
              }
            />
          ))}
        </Timeline>
      )}
      </Card>
    </section>
  );
}
