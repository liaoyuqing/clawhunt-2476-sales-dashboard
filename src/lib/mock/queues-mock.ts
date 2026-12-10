import type { VisitSlot } from "../types";
import { MOCK_VISITS } from "./dashboard-mock";

export interface LeadRow {
  id: string;
  company: string;
  contact: string;
  stage: string;
  owner: string;
  follow_up_today: boolean;
  will_recycle_soon: boolean;
  stage_overdue: boolean;
  recycle_at: string;
  last_follow_up: string;
}

export interface ApprovalRow {
  id: string;
  title: string;
  company: string;
  submitted_by: string;
  submitted_at: string;
  discount: string;
}

export interface ContractRow {
  id: string;
  company: string;
  amount_cents: number;
  sign_deadline: string;
  status: string;
}

export interface HandoverRow {
  id: string;
  company: string;
  from_owner: string;
  to_owner: string;
  requested_at: string;
  reason: string;
}

export const MOCK_LEADS: LeadRow[] = [
  {
    id: "LEAD-3107",
    company: "澜桥智能装备",
    contact: "周敏 · 行政总监",
    stage: "意向确认",
    owner: "林澈",
    follow_up_today: true,
    will_recycle_soon: true,
    stage_overdue: false,
    recycle_at: "2026-12-12",
    last_follow_up: "2026-12-08 16:20",
  },
  {
    id: "LEAD-3115",
    company: "北辰云算科技",
    contact: "徐嘉 · 联合创始人",
    stage: "方案洽谈",
    owner: "林澈",
    follow_up_today: true,
    will_recycle_soon: false,
    stage_overdue: true,
    recycle_at: "2026-12-20",
    last_follow_up: "2026-12-09 10:05",
  },
  {
    id: "LEAD-3122",
    company: "启禾生物医药",
    contact: "何斌 · 园区事务经理",
    stage: "已到访",
    owner: "苏晚",
    follow_up_today: false,
    will_recycle_soon: true,
    stage_overdue: false,
    recycle_at: "2026-12-11",
    last_follow_up: "2026-12-05 09:40",
  },
  {
    id: "LEAD-3140",
    company: "同望新材料",
    contact: "罗静 · 总经理助理",
    stage: "已联系",
    owner: "林澈",
    follow_up_today: true,
    will_recycle_soon: false,
    stage_overdue: true,
    recycle_at: "2026-12-28",
    last_follow_up: "2026-12-04 15:10",
  },
  {
    id: "LEAD-3158",
    company: "澄明医疗器械",
    contact: "蔡一鸣 · 运营负责人",
    stage: "新线索",
    owner: "苏晚",
    follow_up_today: false,
    will_recycle_soon: true,
    stage_overdue: false,
    recycle_at: "2026-12-13",
    last_follow_up: "2026-12-02 11:35",
  },
  {
    id: "LEAD-3166",
    company: "衡远供应链",
    contact: "郑楠 · 副总裁",
    stage: "新线索",
    owner: "林澈",
    follow_up_today: true,
    will_recycle_soon: false,
    stage_overdue: false,
    recycle_at: "2027-01-05",
    last_follow_up: "2026-12-09 14:00",
  },
];

export const MOCK_APPROVALS: ApprovalRow[] = [
  {
    id: "APV-9821",
    title: "首年合同折扣 9 折",
    company: "北辰云算科技",
    submitted_by: "苏晚",
    submitted_at: "2026-12-09 18:22",
    discount: "9.0 折",
  },
  {
    id: "APV-9834",
    title: "会议室包年加购",
    company: "澜桥智能装备",
    submitted_by: "林澈",
    submitted_at: "2026-12-10 09:12",
    discount: "9.5 折",
  },
];

export const MOCK_CONTRACTS: ContractRow[] = [
  {
    id: "CON-4471",
    company: "启禾生物医药",
    amount_cents: 128000000,
    sign_deadline: "2026-12-12",
    status: "待签署",
  },
  {
    id: "CON-4488",
    company: "同望新材料",
    amount_cents: 96000000,
    sign_deadline: "2026-12-15",
    status: "用印中",
  },
];

export const MOCK_HANDOVERS: HandoverRow[] = [];

export function findLead(id: string): LeadRow | undefined {
  return MOCK_LEADS.find((lead) => lead.id === id);
}

export function findVisit(id: string): VisitSlot | undefined {
  return MOCK_VISITS.find((visit) => visit.id === id);
}

