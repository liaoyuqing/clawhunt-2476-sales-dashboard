export type TaskKey =
  | "follow_up_today"
  | "will_recycle_soon"
  | "stage_overdue"
  | "visits_today"
  | "pending_approval"
  | "contract_expiring"
  | "handover_pending";

export type VisitStatus = "checked_in" | "in_progress" | "scheduled" | "completed" | "cancelled";

export interface FunnelStage {
  stage: string;
  label: string;
  count: number;
}

export interface VisitSlot {
  id: string;
  start_time: string;
  company: string;
  status: VisitStatus;
  contact: string;
  purpose: string;
  owner: string;
}

export interface LeadOption {
  id: string;
  company: string;
  stage: string;
}

export interface DashboardMetrics {
  new_leads: number;
  effective_follow_ups: number;
  visits: number;
  signed_amount_cents: number;
  signed_amount_caliber: string;
}

export interface DashboardMeta {
  source: "mock" | "api";
  degraded: boolean;
}

export interface DashboardPayload {
  scope: "self" | "team";
  generated_at: string;
  meta: DashboardMeta;
  tasks: Record<TaskKey, number>;
  metrics: DashboardMetrics;
  funnel: FunnelStage[];
  visits_today: VisitSlot[];
  lead_options: LeadOption[];
}

export const VISIT_STATUS_LABEL: Record<VisitStatus, string> = {
  checked_in: "已到访",
  in_progress: "进行中",
  scheduled: "待到访",
  completed: "已完成",
  cancelled: "已取消",
};

