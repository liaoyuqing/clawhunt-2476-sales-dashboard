import { createMockDashboard } from "./mock/dashboard-mock";
import type { DashboardPayload } from "./types";
import { assertPrivateUpstream } from "./upstream-guard";

const UPSTREAM_TIMEOUT_MS = 5000;

export type DashboardSource = "mock" | "api";

/**
 * Mock is the default so the page renders before the backend lands.
 * Set SALES_DASHBOARD_SOURCE=api plus SALES_API_BASE_URL to hit a real service.
 */
export function resolveDashboardSource(): DashboardSource {
  return process.env.SALES_DASHBOARD_SOURCE === "api" ? "api" : "mock";
}

function withMeta(payload: DashboardPayload, meta: DashboardPayload["meta"]): DashboardPayload {
  return { ...payload, meta };
}

function isUsable(payload: Partial<DashboardPayload>): boolean {
  return Boolean(payload.tasks && payload.metrics && payload.funnel && payload.visits_today);
}

export async function getDashboardPayload(scope: "self" | "team" = "self"): Promise<DashboardPayload> {
  if (resolveDashboardSource() === "mock") {
    return createMockDashboard(scope);
  }

  const baseUrl = (process.env.SALES_API_BASE_URL ?? "").replace(/\/+$/, "");
  if (!baseUrl) {
    return withMeta(createMockDashboard(scope), { source: "mock", degraded: true });
  }

  let upstreamBase: URL;
  try {
    upstreamBase = assertPrivateUpstream(baseUrl);
  } catch {
    // Public or malformed upstream: refuse to forward and stay on the local mock.
    return withMeta(createMockDashboard(scope), { source: "mock", degraded: true });
  }

  try {
    const headers: Record<string, string> = { accept: "application/json" };
    const apiToken = process.env.SALES_API_TOKEN;
    if (apiToken) headers["x-api-key"] = apiToken;

    const response = await fetch(upstreamBase.toString().replace(/\/+$/, "") + "/api/sales/dashboard?scope=" + scope, {
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error("upstream status " + response.status);

    const upstream = (await response.json()) as Partial<DashboardPayload>;
    if (!isUsable(upstream)) throw new Error("upstream payload is missing dashboard sections");

    return {
      scope,
      generated_at: upstream.generated_at ?? new Date().toISOString(),
      meta: { source: "api", degraded: false },
      tasks: upstream.tasks as DashboardPayload["tasks"],
      metrics: upstream.metrics as DashboardPayload["metrics"],
      funnel: upstream.funnel as DashboardPayload["funnel"],
      visits_today: upstream.visits_today as DashboardPayload["visits_today"],
      lead_options: upstream.lead_options ?? [],
    };
  } catch {
    return withMeta(createMockDashboard(scope), { source: "mock", degraded: true });
  }
}

