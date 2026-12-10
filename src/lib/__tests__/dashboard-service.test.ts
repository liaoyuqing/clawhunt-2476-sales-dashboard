import { afterEach, describe, expect, it, vi } from "vitest";
import { getDashboardPayload } from "../dashboard-service";

const ORIGINAL = { ...process.env };

const UPSTREAM_BODY = {
  tasks: {
    follow_up_today: 1,
    will_recycle_soon: 0,
    stage_overdue: 0,
    visits_today: 0,
    pending_approval: 0,
    contract_expiring: 0,
    handover_pending: 0,
  },
  metrics: { new_leads: 1, effective_follow_ups: 1, visits: 0, signed_amount_cents: 0, signed_amount_caliber: "首年金额口径" },
  funnel: [],
  visits_today: [],
};

afterEach(() => {
  process.env = { ...ORIGINAL };
  vi.restoreAllMocks();
});

describe("getDashboardPayload upstream guard", () => {
  it("falls back to the local mock when the configured upstream is public", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    process.env.SALES_DASHBOARD_SOURCE = "api";
    process.env.SALES_API_BASE_URL = "https://api.example.com";
    process.env.SALES_API_TOKEN = "unit-test-token";

    const payload = await getDashboardPayload("self");

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(payload.meta).toEqual({ source: "mock", degraded: true });
    expect(payload.tasks.handover_pending).toBe(0);
  });

  it("still forwards when the upstream is inside the private network", async () => {
    const response = new Response(JSON.stringify(UPSTREAM_BODY), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(response);
    process.env.SALES_DASHBOARD_SOURCE = "api";
    process.env.SALES_API_BASE_URL = "http://10.20.30.40:8000";
    process.env.SALES_API_TOKEN = "unit-test-token";

    const payload = await getDashboardPayload("self");

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(payload.meta).toEqual({ source: "api", degraded: false });
    expect(payload.tasks.follow_up_today).toBe(1);
  });
});
