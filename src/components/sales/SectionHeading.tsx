import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  meta?: ReactNode;
  actions?: ReactNode;
}

export function SectionHeading({ title, meta, actions }: SectionHeadingProps) {
  return (
    <div className="mb-2 flex h-5 items-center justify-between">
      <div className="flex items-center gap-2">
        <h2 className="text-[13px] font-semibold tracking-wide text-ink-800">{title}</h2>
        {meta ? <span className="text-[11px] text-slate-400">{meta}</span> : null}
      </div>
      {actions}
    </div>
  );
}

