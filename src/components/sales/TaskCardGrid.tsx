"use client";

import { Card } from "tdesign-react";
import { NavLink } from "@/components/ui/NavLink";
import { TASK_CARDS } from "@/lib/task-cards";
import type { TaskKey } from "@/lib/types";

const ACCENT: Record<TaskKey, string> = {
  follow_up_today: "bg-brand-500",
  will_recycle_soon: "bg-rose-500",
  stage_overdue: "bg-amber-500",
  visits_today: "bg-teal-500",
  pending_approval: "bg-violet-500",
  contract_expiring: "bg-orange-500",
  handover_pending: "bg-slate-400",
};

interface TaskCardGridProps {
  counts: Record<TaskKey, number>;
}

export function TaskCardGrid({ counts }: TaskCardGridProps) {
  return (
    <div className="grid grid-cols-7 gap-3" data-testid="task-grid">
      {TASK_CARDS.map((card) => {
        const count = counts[card.key] ?? 0;
        const isZero = count === 0;
        return (
          <NavLink
            key={card.key}
            href={card.href}
            data-testid={"task-card-" + card.key}
            data-zero={isZero ? "true" : "false"}
            aria-label={card.label + "，" + count + " 条"}
            className={
              (isZero ? "task-card-zero " : "") +
              "group block h-[96px] rounded-xl focus-ring"
            }
          >
            <Card
              bordered
              hoverShadow={isZero ? false : true}
              className={
                "h-[96px] rounded-xl " +
                (isZero
                  ? "bg-slate-100/80 shadow-none"
                  : "bg-white shadow-card transition group-hover:-translate-y-px group-hover:border-brand-500/40")
              }
              bodyStyle={{
                height: "96px",
                padding: "10px 12px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: "transparent",
              }}
            >
              <span className="flex items-center justify-between gap-1">
                <span
                  className={
                    "flex items-center gap-1.5 text-[12.5px] font-medium " +
                    (isZero ? "text-slate-400" : "text-ink-800")
                  }
                >
                  <span
                    aria-hidden="true"
                    className={"h-1.5 w-1.5 rounded-full " + (isZero ? "bg-slate-300" : ACCENT[card.key])}
                  />
                  {card.label}
                </span>
                <span
                  aria-hidden="true"
                  className={
                    "text-[13px] leading-none " +
                    (isZero ? "text-slate-300" : "text-slate-300 group-hover:text-brand-500")
                  }
                >
                  ›
                </span>
              </span>

              <span className="flex items-baseline gap-1">
                <span
                  className={
                    "text-[28px] font-semibold leading-none tabular-nums " +
                    (isZero ? "text-slate-400" : "text-ink-900")
                  }
                >
                  {count}
                </span>
                <span className="text-[11px] text-slate-400">条</span>
              </span>

              <span className={"block truncate text-[11px] " + (isZero ? "text-slate-400" : "text-slate-500")}>
                {isZero ? "暂无待办" : card.hint}
              </span>
            </Card>
          </NavLink>
        );
      })}
    </div>
  );
}
