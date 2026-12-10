"use client";

import { useMemo, useState } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { Modal } from "@/components/ui/Modal";
import type { LeadOption } from "@/lib/types";

type Panel = "create-lead" | "pick-lead" | "follow-up" | "book-visit" | null;

const FOLLOW_CHANNELS = ["电话", "微信", "到访", "邮件"] as const;
const LEAD_SOURCES = ["线下活动", "会员转介", "官网留资", "电话开发"] as const;
const VISIT_SLOTS = ["09:00-11:00", "11:00-13:00", "14:00-16:00", "16:00-18:00"] as const;

interface QuickActionsProps {
  leadOptions: LeadOption[];
}

export function QuickActions({ leadOptions }: QuickActionsProps) {
  const [panel, setPanel] = useState<Panel>(null);
  const [selectedLead, setSelectedLead] = useState<LeadOption | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const [leadDraft, setLeadDraft] = useState({ company: "", contact: "", source: LEAD_SOURCES[0] as string, note: "" });
  const [followDraft, setFollowDraft] = useState({
    channel: FOLLOW_CHANNELS[0] as string,
    summary: "",
    nextFollowUp: "",
  });
  const [visitDraft, setVisitDraft] = useState({
    company: "",
    date: "",
    slot: VISIT_SLOTS[0] as string,
    headcount: "3",
  });

  const filteredLeads = useMemo(() => {
    const keyword = query.trim();
    if (!keyword) return leadOptions;
    return leadOptions.filter(
      (lead) => lead.company.includes(keyword) || lead.id.toLowerCase().includes(keyword.toLowerCase()),
    );
  }, [leadOptions, query]);

  const closePanel = () => setPanel(null);

  const notify = (message: string) => {
    setToast(message);
    setPanel(null);
  };

  const pickLead = (lead: LeadOption) => {
    setSelectedLead(lead);
    setPanel("follow-up");
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] text-slate-400">快捷操作</span>
      <button
        type="button"
        onClick={() => setPanel("create-lead")}
        className="rounded-lg bg-brand-600 px-3 py-[7px] text-[12.5px] font-medium text-white shadow-sm transition hover:bg-brand-700 focus-ring"
      >
        <span aria-hidden="true" className="mr-1">+</span>
        新建线索
      </button>
      <button
        type="button"
        onClick={() => setPanel("pick-lead")}
        className="rounded-lg border border-slate-300 bg-white px-3 py-[7px] text-[12.5px] font-medium text-ink-800 transition hover:border-brand-500/50 hover:text-brand-700 focus-ring"
      >
        写跟进
      </button>
      <button
        type="button"
        onClick={() => setPanel("book-visit")}
        className="rounded-lg border border-slate-300 bg-white px-3 py-[7px] text-[12.5px] font-medium text-ink-800 transition hover:border-brand-500/50 hover:text-brand-700 focus-ring"
      >
        预约参观
      </button>

      <Modal
        open={panel === "pick-lead"}
        title="选择线索"
        description="先选定一条线索，随后打开写跟进抽屉"
        onClose={closePanel}
      >
        <label className="field-label" htmlFor="lead-search">
          搜索线索
        </label>
        <input
          id="lead-search"
          className="field-input mb-2"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <ul className="max-h-[320px] divide-y divide-slate-100 overflow-y-auto" data-testid="lead-picker-list">
          {filteredLeads.map((lead) => (
            <li key={lead.id}>
              <button
                type="button"
                onClick={() => pickLead(lead)}
                className="flex w-full items-center justify-between gap-3 px-1 py-2.5 text-left transition hover:bg-slate-50 focus-ring"
              >
                <span>
                  <span className="block text-[13px] text-ink-900">{lead.company}</span>
                  <span className="text-[11px] text-slate-500">
                    {lead.id} · {lead.stage}
                  </span>
                </span>
                <span aria-hidden="true" className="text-[12px] text-slate-300">
                  ›
                </span>
              </button>
            </li>
          ))}
          {filteredLeads.length === 0 ? (
            <li className="py-6 text-center text-[12px] text-slate-500">没有匹配的线索</li>
          ) : null}
        </ul>
      </Modal>

      <Drawer
        open={panel === "follow-up"}
        title="写跟进"
        description={
          selectedLead ? selectedLead.company + " · " + selectedLead.id : "请选择一条线索"
        }
        onClose={closePanel}
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closePanel}
              className="rounded-lg border border-slate-300 px-3 py-[7px] text-[12.5px] text-slate-600 hover:bg-slate-50 focus-ring"
            >
              取消
            </button>
            <button
              type="submit"
              form="follow-up-form"
              className="rounded-lg bg-brand-600 px-3 py-[7px] text-[12.5px] font-medium text-white hover:bg-brand-700 focus-ring"
            >
              保存跟进
            </button>
          </div>
        }
      >
        <form
          id="follow-up-form"
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            notify("跟进已记录到本地演示数据，不会提交到服务端");
          }}
        >
          <div>
            <label className="field-label" htmlFor="follow-channel">跟进方式</label>
            <select
              id="follow-channel"
              className="field-input"
              value={followDraft.channel}
              onChange={(event) => setFollowDraft({ ...followDraft, channel: event.target.value })}
            >
              {FOLLOW_CHANNELS.map((channel) => (
                <option key={channel} value={channel}>{channel}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="follow-summary">跟进内容</label>
            <textarea
              id="follow-summary"
              className="field-input h-32 resize-none"
              value={followDraft.summary}
              onChange={(event) => setFollowDraft({ ...followDraft, summary: event.target.value })}
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="follow-next">下次跟进日期</label>
            <input
              id="follow-next"
              type="date"
              className="field-input"
              value={followDraft.nextFollowUp}
              onChange={(event) => setFollowDraft({ ...followDraft, nextFollowUp: event.target.value })}
            />
          </div>
        </form>
      </Drawer>

      <Drawer
        open={panel === "create-lead"}
        title="新建线索"
        description="登记后进入「新线索」阶段，由招商顾问跟进"
        onClose={closePanel}
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closePanel}
              className="rounded-lg border border-slate-300 px-3 py-[7px] text-[12.5px] text-slate-600 hover:bg-slate-50 focus-ring"
            >
              取消
            </button>
            <button
              type="submit"
              form="create-lead-form"
              className="rounded-lg bg-brand-600 px-3 py-[7px] text-[12.5px] font-medium text-white hover:bg-brand-700 focus-ring"
            >
              创建线索
            </button>
          </div>
        }
      >
        <form
          id="create-lead-form"
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!leadDraft.company.trim()) return;
            notify("线索已登记到本地演示数据，不会提交到服务端");
          }}
        >
          <div>
            <label className="field-label" htmlFor="lead-company">企业名称</label>
            <input
              id="lead-company"
              className="field-input"
              value={leadDraft.company}
              onChange={(event) => setLeadDraft({ ...leadDraft, company: event.target.value })}
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="lead-contact">联系人</label>
            <input
              id="lead-contact"
              className="field-input"
              value={leadDraft.contact}
              onChange={(event) => setLeadDraft({ ...leadDraft, contact: event.target.value })}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="lead-source">线索来源</label>
            <select
              id="lead-source"
              className="field-input"
              value={leadDraft.source}
              onChange={(event) => setLeadDraft({ ...leadDraft, source: event.target.value })}
            >
              {LEAD_SOURCES.map((source) => (
                <option key={source} value={source}>{source}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="lead-note">备注</label>
            <textarea
              id="lead-note"
              className="field-input h-24 resize-none"
              value={leadDraft.note}
              onChange={(event) => setLeadDraft({ ...leadDraft, note: event.target.value })}
            />
          </div>
        </form>
      </Drawer>

      <Drawer
        open={panel === "book-visit"}
        title="预约参观"
        description="为会员企业安排到访，确认后进入今日参观时间线"
        onClose={closePanel}
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closePanel}
              className="rounded-lg border border-slate-300 px-3 py-[7px] text-[12.5px] text-slate-600 hover:bg-slate-50 focus-ring"
            >
              取消
            </button>
            <button
              type="submit"
              form="book-visit-form"
              className="rounded-lg bg-brand-600 px-3 py-[7px] text-[12.5px] font-medium text-white hover:bg-brand-700 focus-ring"
            >
              确认预约
            </button>
          </div>
        }
      >
        <form
          id="book-visit-form"
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!visitDraft.company.trim() || !visitDraft.date) return;
            notify("参观已预约到本地演示数据，不会提交到服务端");
          }}
        >
          <div>
            <label className="field-label" htmlFor="visit-company">企业名称</label>
            <input
              id="visit-company"
              className="field-input"
              value={visitDraft.company}
              onChange={(event) => setVisitDraft({ ...visitDraft, company: event.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="field-label" htmlFor="visit-date">参观日期</label>
              <input
                id="visit-date"
                type="date"
                className="field-input"
                value={visitDraft.date}
                onChange={(event) => setVisitDraft({ ...visitDraft, date: event.target.value })}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="visit-slot">时段</label>
              <select
                id="visit-slot"
                className="field-input"
                value={visitDraft.slot}
                onChange={(event) => setVisitDraft({ ...visitDraft, slot: event.target.value })}
              >
                {VISIT_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="field-label" htmlFor="visit-headcount">来访人数</label>
            <input
              id="visit-headcount"
              type="number"
              min="1"
              className="field-input"
              value={visitDraft.headcount}
              onChange={(event) => setVisitDraft({ ...visitDraft, headcount: event.target.value })}
            />
          </div>
        </form>
      </Drawer>

      {toast ? (
        <div
          role="status"
          data-testid="quick-action-toast"
          className="fixed bottom-6 right-6 z-[60] rounded-lg border border-slate-200 bg-white px-4 py-3 text-[12.5px] text-ink-800 shadow-xl animate-fade-in"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}

