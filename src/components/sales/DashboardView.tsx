"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Col, Row } from "tdesign-react";
import { FunnelChart } from "./FunnelChart";
import { MetricCardRow } from "./MetricCardRow";
import { QuickActions } from "./QuickActions";
import { SectionHeading } from "./SectionHeading";
import { TaskCardGrid } from "./TaskCardGrid";
import { VisitTimeline } from "./VisitTimeline";
import { formatShortDateTime } from "@/lib/format";
import type { DashboardPayload } from "@/lib/types";

export const DASHBOARD_ENDPOINT = "/api/sales/dashboard?scope=self";
export const DEFAULT_REFRESH_INTERVAL_MS = 5 * 60 * 1000;

interface DashboardViewProps {
  initialData: DashboardPayload;
  /** Test hook: production always uses the five minute cadence. */
  refreshIntervalMs?: number;
}

type RefreshStatus = "idle" | "refreshing" | "error";

export function DashboardView({
  initialData,
  refreshIntervalMs = DEFAULT_REFRESH_INTERVAL_MS,
}: DashboardViewProps) {
  const [payload, setPayload] = useState(initialData);
  const [status, setStatus] = useState<RefreshStatus>("idle");
  const [paused, setPaused] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState(initialData.generated_at);
  const [refreshCount, setRefreshCount] = useState(0);
  const inFlight = useRef(false);

  const refresh = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("refreshing");
    try {
      const response = await fetch(DASHBOARD_ENDPOINT, {
        headers: { accept: "application/json" },
        cache: "no-store",
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const next = (await response.json()) as DashboardPayload;
      setPayload(next);
      setLastSyncedAt(next.generated_at);
      setStatus("idle");
      setRefreshCount((count) => count + 1);
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;

    const stop = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    };

    const start = () => {
      if (timer !== null) return;
      timer = setInterval(() => {
        void refresh();
      }, refreshIntervalMs);
    };

    const pageHidden = () => typeof document !== "undefined" && document.visibilityState === "hidden";

    // Visibility API: hidden tabs keep no timer, becoming visible refreshes once then resumes.
    const applyVisibility = (resume: boolean) => {
      if (pageHidden()) {
        stop();
        setPaused(true);
        return;
      }
      setPaused(false);
      start();
      if (resume) void refresh();
    };

    applyVisibility(false);
    const onVisibilityChange = () => applyVisibility(true);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [refresh, refreshIntervalMs]);

  const intervalMinutes = Math.max(1, Math.round(refreshIntervalMs / 60000));
  const statusText = paused
    ? "自动刷新已暂停（页面不可见）"
    : status === "refreshing"
      ? "正在刷新…"
      : status === "error"
        ? "刷新失败，下一周期自动重试"
        : "上次同步 " + formatShortDateTime(lastSyncedAt) + " · 每 " + intervalMinutes + " 分钟自动刷新";

  const sourceLabel = payload.meta.source === "api" ? "真实接口" : "本地 mock";
  const monthLabel = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    timeZone: "Asia/Shanghai",
  }).format(new Date(payload.generated_at));

  const totalTask = Object.values(payload.tasks).reduce((total, count) => total + count, 0);

  return (
    <main className="mx-auto w-full max-w-[1680px] px-6 pb-6 pt-5" data-testid="dashboard-main">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-[20px] font-semibold leading-6 tracking-tight text-ink-900">我的工作台</h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-slate-500">
            <span>数据范围：本人 · 招商一组 林澈</span>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <span
              data-testid="auto-refresh-state"
              data-paused={paused ? "true" : "false"}
              data-refresh-count={refreshCount}
              aria-live="polite"
              className="inline-flex items-center gap-1.5"
            >
              <span
                aria-hidden="true"
                className={
                  "inline-block h-1.5 w-1.5 rounded-full " +
                  (paused ? "bg-slate-400" : status === "error" ? "bg-rose-500" : "bg-emerald-500")
                }
              />
              {statusText}
            </span>
            <span
              data-testid="data-source-badge"
              className="rounded border border-slate-200 bg-white px-1.5 py-[1px] text-[10.5px] text-slate-500"
            >
              数据源：{sourceLabel}
            </span>
          </div>
        </div>
        <QuickActions leadOptions={payload.lead_options} />
      </div>

      {status === "error" ? (
        <div role="alert" className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[12px] text-rose-700">
          自动刷新未成功，页面继续展示上一次同步的数据。
        </div>
      ) : null}

      <section className="mt-3" aria-label="今日待办">
        <SectionHeading
          title="今日待办"
          meta={"共 " + totalTask + " 项待处理"}
          actions={<span className="text-[11px] text-slate-400">点击卡片进入对应列表并带上筛选</span>}
        />
        <TaskCardGrid counts={payload.tasks} />
      </section>

      <section className="mt-4" aria-label="本月指标">
        <SectionHeading title="本月指标" meta={monthLabel} />
        <MetricCardRow metrics={payload.metrics} />
      </section>

      <Row gutter={[16, 16]} className="mt-4">
        <Col xs={12} md={8} lg={8} xl={8}>
          <FunnelChart stages={payload.funnel} />
        </Col>
        <Col xs={12} md={4} lg={4} xl={4}>
          <VisitTimeline visits={payload.visits_today} />
        </Col>
      </Row>
    </main>
  );
}

