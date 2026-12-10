import { describe, expect, it } from "vitest";
import { filterLeads, resolveLeadFilters } from "../lead-filters";
import { MOCK_LEADS } from "../mock/queues-mock";

describe("resolveLeadFilters", () => {
  it("keeps only the recycle-soon filter carried by the dashboard card link", () => {
    expect(resolveLeadFilters({ will_recycle_soon: "true" })).toEqual(["will_recycle_soon"]);
  });

  it("ignores a parameter whose value is not true", () => {
    expect(resolveLeadFilters({ will_recycle_soon: "false", stage_overdue: "1" })).toEqual([]);
  });

  it("combines several active filters", () => {
    expect(
      resolveLeadFilters({ will_recycle_soon: "true", follow_up_today: "true" }),
    ).toEqual(["follow_up_today", "will_recycle_soon"]);
  });
});

describe("filterLeads", () => {
  it("keeps only leads flagged as being close to the recycle node", () => {
    const rows = filterLeads(MOCK_LEADS, ["will_recycle_soon"]);

    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((lead) => lead.will_recycle_soon)).toBe(true);
    expect(rows.length).toBeLessThan(MOCK_LEADS.length);
  });

  it("returns every lead when no filter is active", () => {
    expect(filterLeads(MOCK_LEADS, [])).toHaveLength(MOCK_LEADS.length);
  });
});

