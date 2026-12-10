"use client";

import { Card } from "tdesign-react";
import { NavLink } from "@/components/ui/NavLink";
import { SectionHeading } from "./SectionHeading";
import { formatCount } from "@/lib/format";
import type { FunnelStage } from "@/lib/types";

interface FunnelChartProps {
  stages: FunnelStage[];
}

const BODY_STYLE = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: "12px 16px 14px",
} as const;

export function FunnelChart({ stages }: FunnelChartProps) {
  const max = stages.reduce((acc, stage) => Math.max(acc, stage.count), 0) || 1;

  return (
    <section aria-label="线索漏斗" className="h-full">
      <Card
        bordered
        className="flex h-full min-h-[300px] flex-col rounded-xl shadow-card"
        bodyStyle={{ ...BODY_STYLE }}
      >
      <SectionHeading
        title="线索漏斗"
        meta="当前阶段数量"
        actions={
          <NavLink href="/sales/funnel" className="text-[11px] text-slate-500 hover:text-brand-600 focus-ring">
            打开看板 ›
          </NavLink>
        }
      />

      <ul className="mt-2 flex flex-1 flex-col justify-between gap-1">
        {stages.map((stage) => {
          const width = Math.max(6, Math.round((stage.count / max) * 100));
          return (
            <li key={stage.stage}>
              <NavLink
                href={"/sales/funnel?stage=" + encodeURIComponent(stage.stage) + "#stage-" + stage.stage}
                data-testid={"funnel-stage-" + stage.stage}
                aria-label={stage.label + " " + stage.count + " 家，查看看板"}
                className="group grid grid-cols-[64px_minmax(0,1fr)_44px] items-center gap-2 rounded-md px-1 py-[5px] hover:bg-slate-50 focus-ring"
              >
                <span className="text-[12px] text-slate-600 group-hover:text-ink-900">{stage.label}</span>
                <span className="relative block h-[14px] overflow-hidden rounded-full bg-slate-100">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-600 to-brand-500/70"
                    style={{ width: width + "%" }}
                  />
                </span>
                <span className="text-right text-[12px] font-medium tabular-nums text-ink-800">
                  {formatCount(stage.count)}
                </span>
              </NavLink>
            </li>
          );
        })}
      </ul>
      </Card>
    </section>
  );
}
