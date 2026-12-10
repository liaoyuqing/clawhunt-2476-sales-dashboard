import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { QuickActions } from "../QuickActions";
import { createMockDashboard } from "@/lib/mock/dashboard-mock";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const leadOptions = createMockDashboard("self").lead_options;

describe("QuickActions", () => {
  it("asks for a lead first and then opens the follow-up drawer", async () => {
    const user = userEvent.setup();
    render(<QuickActions leadOptions={leadOptions} />);

    await user.click(screen.getByRole("button", { name: "写跟进" }));
    expect(screen.getByRole("dialog", { name: "选择线索" })).toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: "写跟进" })).toBeNull();

    await user.click(screen.getByRole("button", { name: /澜桥智能装备/ }));

    expect(screen.queryByRole("dialog", { name: "选择线索" })).toBeNull();
    expect(screen.getByRole("dialog", { name: "写跟进" })).toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "写跟进" })).toHaveTextContent("澜桥智能装备");
  });

  it("books a visit from the quick action and confirms in place", async () => {
    const user = userEvent.setup();
    render(<QuickActions leadOptions={leadOptions} />);

    await user.click(screen.getByRole("button", { name: "预约参观" }));
    const drawer = screen.getByRole("dialog", { name: "预约参观" });
    await user.type(screen.getByLabelText("企业名称"), "澄明医疗器械");
    await user.type(screen.getByLabelText("参观日期"), "2026-12-12");
    await user.click(screen.getByRole("button", { name: "确认预约" }));

    expect(screen.getByTestId("quick-action-toast")).toHaveTextContent("参观已预约");
    expect(drawer).not.toBeInTheDocument();
  });
});

