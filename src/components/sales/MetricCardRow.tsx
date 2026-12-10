"use client";

import { Card, Col, Row } from "tdesign-react";
import { formatCentsYuan, formatCount } from "@/lib/format";
import type { DashboardMetrics } from "@/lib/types";

interface MetricCardRowProps {
  metrics: DashboardMetrics;
}

const BODY_STYLE = {
  height: "96px",
  padding: "10px 16px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
} as const;

export function MetricCardRow({ metrics }: MetricCardRowProps) {
  const cards = [
    { key: "new_leads", label: "新增线索", value: formatCount(metrics.new_leads), unit: "家", note: "本月新建会员企业线索" },
    { key: "effective_follow_ups", label: "有效跟进", value: formatCount(metrics.effective_follow_ups), unit: "次", note: "本月产生有效触达的跟进" },
    { key: "visits", label: "到访", value: formatCount(metrics.visits), unit: "场", note: "本月完成的企业到访" },
    {
      key: "signed_amount",
      label: "签约额",
      value: formatCentsYuan(metrics.signed_amount_cents),
      unit: "",
      note: "本月新签合同金额",
      badge: metrics.signed_amount_caliber,
    },
  ];

  return (
    <Row gutter={[12, 12]} data-testid="metric-grid">
      {cards.map((card) => (
        <Col key={card.key} xs={12} sm={12} md={6} lg={3} xl={3}>
          <div data-testid={"metric-card-" + card.key} className="h-[96px]">
            <Card bordered className="h-[96px] rounded-xl shadow-card" bodyStyle={{ ...BODY_STYLE }}>
              <div className="flex items-center gap-2">
                <span className="text-[12.5px] font-medium text-ink-800">{card.label}</span>
                {card.badge ? (
                  <span className="rounded-full border border-brand-500/25 bg-brand-50 px-2 py-[1px] text-[10.5px] font-medium text-brand-700">
                    {card.badge}
                  </span>
                ) : null}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-[26px] font-semibold leading-none tabular-nums text-ink-900">{card.value}</span>
                {card.unit ? <span className="text-[11px] text-slate-400">{card.unit}</span> : null}
              </div>
              <p className="truncate text-[11px] text-slate-500">{card.note}</p>
            </Card>
          </div>
        </Col>
      ))}
    </Row>
  );
}
