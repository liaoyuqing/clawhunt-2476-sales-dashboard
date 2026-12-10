"use client";

import { Tag } from "tdesign-react";
import type { VisitStatus } from "@/lib/types";
import { VISIT_STATUS_LABEL } from "@/lib/types";

const THEME: Record<VisitStatus, "default" | "primary" | "success" | "warning" | "danger"> = {
  checked_in: "success",
  in_progress: "primary",
  scheduled: "default",
  completed: "success",
  cancelled: "danger",
};

export function StatusPill({ status }: { status: VisitStatus }) {
  return (
    <Tag size="small" variant="light" theme={THEME[status]} className="whitespace-nowrap">
      {VISIT_STATUS_LABEL[status]}
    </Tag>
  );
}
