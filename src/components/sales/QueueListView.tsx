"use client";

import type { ReactNode } from "react";
import { Card, Table, Tag } from "tdesign-react";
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
  const tableColumns = columns.map((columnTitle, index) => ({
    colKey: "column-" + index,
    title: columnTitle,
    cell: ({ row }: { row: QueueRow }) => row.cells[index] ?? null,
  }));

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
          <Tag variant="light" theme="default" size="small">全部记录</Tag>
        ) : (
          <>
            {filters.map((filter) => (
              <span key={filter.label + filter.value} data-testid="active-filter">
                <Tag variant="light" theme="primary" size="small">
                  {filter.label}：{filter.value}
                </Tag>
              </span>
            ))}
            <NavLink href={basePath} className="text-[11px] text-slate-500 hover:text-brand-700 focus-ring">
              清除筛选
            </NavLink>
          </>
        )}
      </div>

      <Card bordered className="mt-2 overflow-hidden rounded-xl shadow-card" bodyStyle={{ padding: 0 }}>
        <Table
          rowKey="id"
          hover
          columns={tableColumns}
          data={rows}
          empty={<p className="py-12 text-center text-[12.5px] text-slate-400">{emptyText}</p>}
        />
      </Card>
      <p className="mt-3 text-[11px] text-slate-400">共 {rows.length} 条记录</p>
    </main>
  );
}
