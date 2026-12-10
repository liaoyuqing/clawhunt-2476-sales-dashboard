import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FunnelChart } from "../FunnelChart";
import { MOCK_FUNNEL } from "@/lib/mock/dashboard-mock";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

describe("FunnelChart", () => {
  it("scales each bar against the largest stage", () => {
    render(<FunnelChart stages={MOCK_FUNNEL} />);

    const widest = screen.getByTestId("funnel-stage-new").querySelector("[style]");
    const second = screen.getByTestId("funnel-stage-contacted").querySelector("[style]");

    expect(widest).toHaveStyle({ width: "100%" });
    expect(second).toHaveStyle({ width: "67%" });
  });

  it("opens the funnel board on the clicked stage column", async () => {
    const user = userEvent.setup();
    render(<FunnelChart stages={MOCK_FUNNEL} />);

    await user.click(screen.getByTestId("funnel-stage-qualified"));

    expect(push).toHaveBeenCalledWith("/sales/funnel?stage=qualified#stage-qualified");
  });
});

