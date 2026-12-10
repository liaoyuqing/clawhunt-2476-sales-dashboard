import type { ReactNode } from "react";
import { NavLink } from "@/components/ui/NavLink";

export interface QueueFilter {
  label: string;
  value: string;
}

export interface QueueRow {
  id: string;
  cells: ReactNode[];
}

interface QueueListViewProps {
  title: string;
  description: string;
  basePath: string;
  filters: QueueFilter[];
  columns: string[];
  rows: QueueRow[];
  emptyText: string;
}

export function QueueListView({
  title,
  description,
  basePath,
  filters,
  columns,
  rows,
  emptyText,
}: QueueListViewProps) {
  return (
    <main className="mx-auto w-full max-w-[1680px] px-6 pb-8 pt-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="label-caps">招商工作台</p>
          <h1 className="mt-1 text-[20px] font-semibold tracking-tight text-ink-900">{title}</h1>
          <p className="mt-1 text-[12px] text-slate-500">{description}</p>
        </div>
        <NavLink href="/sales" className="text-[12px] text-brand-700 hover:underline focus-ring">
          返回工作台
        </NavLink>
      </div>

      <div className="mt-3 flex min-h-[26px] flex-wrap items-center gap-2">
        <span className="text-[11px] text-slate-400">已应用筛选</span>
        {filters.length === 0 ? (
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-500">全部记录</span>
        ) : (
          <>
            {filters.map((filter) => (
              <span
                key={filter.label + filter.value}
                data-testid="active-filter"
                className="rounded-full border border-brand-500/25 bg-brand-50 px-2.5 py-1 text-[11px] text-brand-700"
              >
                {filter.label}：{filter.value}
              </span>
            ))}
            <NavLink href={basePath} className="text-[11px] text-slate-500 hover:text-brand-700 focus-ring">
              清除筛选
            </NavLink>
          </>
        )}
      </div>

      <div className="card mt-2 overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70">
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-4 py-2.5 text-[11.5px] font-medium text-slate-500"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-[12.5px] text-slate-400">
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/60">
                  {row.cells.map((cell, index) => (
                    <td key={index} className="px-4 py-3 text-[12.5px] text-ink-800">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-slate-400">共 {rows.length} 条记录</p>
    </main>
  );
}

