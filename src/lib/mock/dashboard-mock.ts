import type { DashboardPayload, FunnelStage, TaskKey, VisitSlot } from "../types";

/**
 * Fixture used while the dashboard endpoint is not wired to a backend yet.
 * Every company and amount below is invented for the demo; no real customer data.
 */
const TASK_COUNTS: Record<TaskKey, number> = {
  follow_up_today: 12,
  will_recycle_soon: 5,
  stage_overdue: 3,
  visits_today: 4,
  pending_approval: 0,
  contract_expiring: 2,
  handover_pending: 0,
};

export const MOCK_VISITS: VisitSlot[] = [
  {
    id: "VST-20261210-01",
    start_time: "2026-12-10T09:30:00+08:00",
    company: "澜桥智能装备",
    status: "checked_in",
    contact: "行政总监 周敏",
    purpose: "二层独立办公区带看",
    owner: "招商一组 · 林澈",
  },
  {
    id: "VST-20261210-02",
    start_time: "2026-12-10T11:00:00+08:00",
    company: "北辰云算科技",
    status: "in_progress",
    contact: "联合创始人 徐嘉",
    purpose: "共享会议室与路演厅带看",
    owner: "招商一组 · 林澈",
  },
  {
    id: "VST-20261210-03",
    start_time: "2026-12-10T14:00:00+08:00",
    company: "启禾生物医药",
    status: "scheduled",
    contact: "园区事务经理 何斌",
    purpose: "实验室配套与入驻政策说明",
    owner: "招商二组 · 苏晚",
  },
  {
    id: "VST-20261210-04",
    start_time: "2026-12-10T16:30:00+08:00",
    company: "同望新材料",
    status: "scheduled",
    contact: "总经理助理 罗静",
    purpose: "整层定制方案复勘",
    owner: "招商一组 · 林澈",
  },
];

export const MOCK_FUNNEL: FunnelStage[] = [
  { stage: "new", label: "新线索", count: 128 },
  { stage: "contacted", label: "已联系", count: 86 },
  { stage: "qualified", label: "意向确认", count: 54 },
  { stage: "visited", label: "已到访", count: 31 },
  { stage: "proposal", label: "方案洽谈", count: 18 },
  { stage: "won", label: "已签约", count: 9 },
];

export function createMockDashboard(scope: "self" | "team" = "self"): DashboardPayload {
  return {
    scope,
    generated_at: new Date().toISOString(),
    meta: { source: "mock", degraded: false },
    tasks: { ...TASK_COUNTS },
    metrics: {
      new_leads: 38,
      effective_follow_ups: 126,
      visits: 17,
      signed_amount_cents: 486000000,
      signed_amount_caliber: "首年金额口径",
    },
    funnel: MOCK_FUNNEL.map((stage) => ({ ...stage })),
    visits_today: MOCK_VISITS.map((visit) => ({ ...visit })),
    lead_options: [
      { id: "LEAD-3107", company: "澜桥智能装备", stage: "意向确认" },
      { id: "LEAD-3115", company: "北辰云算科技", stage: "方案洽谈" },
      { id: "LEAD-3122", company: "启禾生物医药", stage: "已到访" },
      { id: "LEAD-3140", company: "同望新材料", stage: "已联系" },
      { id: "LEAD-3158", company: "澄明医疗器械", stage: "新线索" },
    ],
  };
}
