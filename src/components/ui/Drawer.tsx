"use client";

import type { ReactNode } from "react";
import { Drawer as TDesignDrawer } from "tdesign-react";

interface DrawerProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * 抽屉同样由 TDesign Drawer 承载，仅当打开时挂载，关闭即卸载，避免隐藏层继续响应键盘焦点。
 */
export function Drawer({ open, title, description, onClose, children, footer }: DrawerProps) {
  if (!open) return null;

  return (
    <TDesignDrawer
      visible
      placement="right"
      size="448px"
      header={title}
      footer={footer}
      closeOnOverlayClick
      closeOnEscKeydown
      onClose={() => onClose()}
    >
      <div role="dialog" aria-modal="true" aria-label={title} data-testid="drawer-panel" className="flex h-full flex-col">
        {description ? <p className="mb-3 text-[12px] text-slate-500">{description}</p> : null}
        <div className="flex-1">{children}</div>
      </div>
    </TDesignDrawer>
  );
}
