"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type { KanbanItem } from "@/shared/types/kanban";
import type { KanbanColumnId } from "@/shared/types/kanban";
import { KanbanCard } from "./KanbanCard";

function getItemId(item: KanbanItem): string {
  return item.type === "order"
    ? `order-${item.data.id}`
    : `shipment-${item.data.id}`;
}

interface DraggableKanbanCardProps {
  item: KanbanItem;
  columnId: KanbanColumnId;
  onClick?: () => void;
  disabled?: boolean;
}

export function DraggableKanbanCard({
  item,
  columnId,
  onClick,
  disabled = false,
}: DraggableKanbanCardProps) {
  const id = getItemId(item);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id,
    data: { item, fromColumnId: columnId },
    disabled,
  });

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group/card relative ${isDragging ? "z-50 opacity-40" : ""}`}
    >
      <KanbanCard item={item} columnId={columnId} onClick={onClick} />
      <button
        type="button"
        aria-label="Arrastrar"
        disabled={disabled}
        className="absolute right-2 top-2 cursor-grab touch-none rounded p-0.5 text-zinc-400 opacity-40 transition-opacity hover:opacity-100 focus:opacity-100 focus:outline-none active:cursor-grabbing disabled:pointer-events-none disabled:opacity-30 group-hover/card:opacity-80"
        {...(!disabled ? { ...attributes, ...listeners } : {})}
      >
        <GripVertical className="size-4" aria-hidden />
      </button>
    </div>
  );
}

export { getItemId };
