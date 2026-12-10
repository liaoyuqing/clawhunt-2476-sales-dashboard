"use client";

import type { ReactNode } from "react";
import { Dialog } from "tdesign-react";

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
}

/**
 * TDesign 的 Dialog 根节点不暴露 dialog 语义，这里把 role 与可访问名称补在内容容器上，
 * 保证键盘用户与读屏软件拿到的是一个带标题的对话框。
 */
export function Modal({ open, title, description, onClose, children }: ModalProps) {
  if (!open) return null;

  return (
    <Dialog
      visible
      header={title}
      footer={null}
      width={560}
      placement="center"
      closeOnOverlayClick
      closeOnEscKeydown
      onClose={() => onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-testid="modal-panel"
        className="max-h-[64vh] overflow-y-auto pr-1"
      >
        {description ? <p className="mb-3 text-[12px] text-slate-500">{description}</p> : null}
        {children}
      </div>
    </Dialog>
  );
}
