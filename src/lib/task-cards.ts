import type { TaskKey } from "./types";

export interface TaskCardDefinition {
  key: TaskKey;
  label: string;
  hint: string;
  href: string;
}

/** Order follows the ticket: seven cards on the first row, left to right. */
export const TASK_CARDS: TaskCardDefinition[] = [
  {
    key: "follow_up_today",
    label: "今日应跟进",
    hint: "今日约定跟进且尚未记录的线索",
    href: "/sales/leads?follow_up_today=true",
  },
  {
    key: "will_recycle_soon",
    label: "即将回收",
    hint: "三日内到达回收节点，需确认续跟或释放",
    href: "/sales/leads?will_recycle_soon=true",
  },
  {
    key: "stage_overdue",
    label: "阶段超时",
    hint: "在当前阶段停留超过阈值",
    href: "/sales/leads?stage_overdue=true",
  },
  {
    key: "visits_today",
    label: "今日参观",
    hint: "今日预约到访的会员企业",
    href: "/sales/visits?date=today",
  },
  {
    key: "pending_approval",
    label: "待我审批",
    hint: "报价与折扣审批单",
    href: "/sales/approvals",
  },
  {
    key: "contract_expiring",
    label: "签署将截止",
    hint: "七日内到达签署截止日",
    href: "/sales/contracts?expiring=true",
  },
  {
    key: "handover_pending",
    label: "待交接",
    hint: "待接收或待移交的线索与客户",
    href: "/sales/handovers",
  },
];

