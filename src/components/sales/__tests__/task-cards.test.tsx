import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskCardGrid } from "../TaskCardGrid";
import type { TaskKey } from "@/lib/types";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const COUNTS: Record<TaskKey, number> = {
  follow_up_today: 12,
  will_recycle_soon: 5,
  stage_overdue: 3,
  visits_today: 4,
  pending_approval: 0,
  contract_expiring: 2,
  handover_pending: 0,
};

describe("TaskCardGrid", () => {
  it("renders the seven to-do cards in ticket order", () => {
    render(<TaskCardGrid counts={COUNTS} />);

    const cards = screen.getAllByTestId(/^task-card-/);
    expect(cards).toHaveLength(7);
    expect(cards.map((card) => card.getAttribute("data-testid"))).toEqual([
      "task-card-follow_up_today",
      "task-card-will_recycle_soon",
      "task-card-stage_overdue",
      "task-card-visits_today",
      "task-card-pending_approval",
      "task-card-contract_expiring",
      "task-card-handover_pending",
    ]);
  });

  it("greys out a card whose count is zero and keeps a counted card active", () => {
    render(<TaskCardGrid counts={COUNTS} />);

    const zeroCard = screen.getByTestId("task-card-pending_approval");
    expect(zeroCard).toHaveAttribute("data-zero", "true");
    expect(zeroCard).toHaveClass("task-card-zero");
    expect(zeroCard).toHaveTextContent("0");
    expect(zeroCard).toHaveTextContent("暂无待办");

    const activeCard = screen.getByTestId("task-card-follow_up_today");
    expect(activeCard).toHaveAttribute("data-zero", "false");
    expect(activeCard).not.toHaveClass("task-card-zero");
    expect(activeCard).toHaveTextContent("12");
  });

  it("routes the recycle-soon card to the filtered lead list", async () => {
    const user = userEvent.setup();
    render(<TaskCardGrid counts={COUNTS} />);

    const card = screen.getByTestId("task-card-will_recycle_soon");
    expect(card).toHaveAttribute("href", "/sales/leads?will_recycle_soon=true");

    await user.click(card);

    expect(push).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledWith("/sales/leads?will_recycle_soon=true");
  });
});

