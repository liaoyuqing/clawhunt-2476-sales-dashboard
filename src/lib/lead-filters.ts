import type { LeadRow } from "./mock/queues-mock";

export const LEAD_FILTER_KEYS = ["follow_up_today", "will_recycle_soon", "stage_overdue"] as const;

export type LeadFilterKey = (typeof LEAD_FILTER_KEYS)[number];

const FILTER_LABELS: Record<LeadFilterKey, string> = {
  follow_up_today: "今日应跟进",
  will_recycle_soon: "即将回收",
  stage_overdue: "阶段超时",
};

/** Reads the dashboard card parameters; only the literal "true" turns a filter on. */
export function resolveLeadFilters(params: Record<string, string | string[] | undefined>): LeadFilterKey[] {
  return LEAD_FILTER_KEYS.filter((key) => params[key] === "true");
}

export function filterLeads(leads: LeadRow[], filters: LeadFilterKey[]): LeadRow[] {
  return leads.filter((lead) => filters.every((key) => lead[key]));
}

export function describeLeadFilter(key: LeadFilterKey): string {
  return FILTER_LABELS[key];
}

