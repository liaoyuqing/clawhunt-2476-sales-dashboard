import type { VisitStatus } from "@/lib/types";
import { VISIT_STATUS_LABEL } from "@/lib/types";

const TONE: Record<VisitStatus, string> = {
  checked_in: "border-emerald-200 bg-emerald-50 text-emerald-700",
  in_progress: "border-sky-200 bg-sky-50 text-sky-700",
  scheduled: "border-slate-200 bg-slate-50 text-slate-600",
  completed: "border-teal-200 bg-teal-50 text-teal-700",
  cancelled: "border-rose-200 bg-rose-50 text-rose-600",
};

export function StatusPill({ status }: { status: VisitStatus }) {
  return (
    <span className={"inline-flex items-center rounded-full border px-2 py-[2px] text-[11px] " + TONE[status]}>
      {VISIT_STATUS_LABEL[status]}
    </span>
  );
}

