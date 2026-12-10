import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createMockDashboard } from "@/lib/mock/dashboard-mock";
import { DashboardView } from "../DashboardView";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const payload = createMockDashboard("self");

function setVisibility(hidden: boolean) {
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => (hidden ? "hidden" : "visible"),
  });
  Object.defineProperty(document, "hidden", {
    configurable: true,
    get: () => hidden,
  });
}

async function flush() {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

afterEach(() => {
  setVisibility(false);
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("DashboardView", () => {
  it("renders the to-do row, the monthly metrics and the third row", () => {
    setVisibility(false);
    render(<DashboardView initialData={payload} />);

    expect(screen.getAllByTestId(/^task-card-/)).toHaveLength(7);
    expect(screen.getAllByTestId(/^metric-card-/)).toHaveLength(4);
    expect(screen.getByTestId("metric-card-signed_amount")).toHaveTextContent("首年金额口径");
    expect(screen.getByText("¥4,860,000")).toBeInTheDocument();
    expect(screen.getAllByTestId(/^funnel-stage-/)).toHaveLength(6);
    expect(screen.getAllByTestId(/^visit-row-/)).toHaveLength(4);
    expect(screen.getByTestId("data-source-badge")).toHaveTextContent("本地 mock");
  });

  it("refreshes every five minutes while visible", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal("fetch", fetchMock);
    setVisibility(false);

    render(<DashboardView initialData={payload} refreshIntervalMs={300000} />);
    expect(fetchMock).not.toHaveBeenCalled();

    await act(async () => {
      vi.advanceTimersByTime(300000);
    });
    await flush();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/sales/dashboard?scope=self", expect.any(Object));
    expect(screen.getByTestId("auto-refresh-state")).toHaveAttribute("data-refresh-count", "1");
  });

  it("pauses the timer while the page is hidden and resumes when it is visible again", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal("fetch", fetchMock);
    setVisibility(false);

    render(<DashboardView initialData={payload} refreshIntervalMs={300000} />);
    const state = () => screen.getByTestId("auto-refresh-state");
    expect(state()).toHaveAttribute("data-paused", "false");

    await act(async () => {
      vi.advanceTimersByTime(300000);
    });
    await flush();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    setVisibility(true);
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(state()).toHaveAttribute("data-paused", "true");

    await act(async () => {
      vi.advanceTimersByTime(300000 * 4);
    });
    await flush();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    setVisibility(false);
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await flush();
    expect(state()).toHaveAttribute("data-paused", "false");
    expect(fetchMock).toHaveBeenCalledTimes(2);

    await act(async () => {
      vi.advanceTimersByTime(300000);
    });
    await flush();
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});

