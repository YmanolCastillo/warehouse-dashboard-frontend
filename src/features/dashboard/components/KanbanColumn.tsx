"use client";

import { useDroppable } from "@dnd-kit/core";
import { Package } from "lucide-react";
import { DraggableKanbanCard } from "./DraggableKanbanCard";
import { KANBAN_COLUMNS, COLUMN_ACCENT_CLASSES } from "../constants";
import type { KanbanColumnProps } from "../../../shared/types/kanban";

export function KanbanColumn({
  id,
  title,
  items,
  onItemClick,
  isUpdating = false,
}: KanbanColumnProps) {
  const columnConfig = KANBAN_COLUMNS.find((c) => c.id === id);
  const Icon = columnConfig?.icon;
  const accentClass = COLUMN_ACCENT_CLASSES[id];
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`flex min-w-[260px] max-w-[320px] flex-col rounded-xl border border-zinc-200/80 bg-white/70 shadow-sm backdrop-blur-sm transition-all duration-300 dark:border-zinc-700/80 dark:bg-zinc-900/70 sm:min-w-[280px] ${accentClass} ${isOver ? "scale-[1.02] bg-warehouse-operational/5 ring-2 ring-warehouse-operational ring-offset-2 dark:bg-warehouse-operational/10" : ""} ${isUpdating ? "pointer-events-none opacity-75" : ""}`}
    >
      <div className="flex items-center gap-2 border-b border-zinc-200/80 px-4 py-3 dark:border-zinc-700/80">
        {Icon && (
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            <Icon className="size-4" aria-hidden />
          </div>
        )}
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 2xl:text-xl">
          {title}
        </h3>
        <span className="ml-auto rounded-full bg-zinc-200/80 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-700/80 dark:text-zinc-400">
          {items.length}
        </span>
      </div>
      <div className="max-h-[50vh] min-h-[120px] flex-1 overflow-y-auto p-3 sm:max-h-[calc(100vh-340px)]">
        {items.length === 0 ? (
          <div
            className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed py-10 text-zinc-500 transition-all duration-200 dark:text-zinc-400 ${isOver ? "border-warehouse-operational bg-warehouse-operational/5 dark:border-warehouse-operational dark:bg-warehouse-operational/10" : "border-zinc-200/80 dark:border-zinc-600/60"}`}
            aria-label="Empty column"
          >
            <div className="rounded-full bg-zinc-100 p-3 dark:bg-zinc-800">
              <Package className="size-6" aria-hidden />
            </div>
            <p className="text-sm font-medium">No items</p>
            <p className="text-xs">Drag or create from Admin</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {items.map((item) => {
              const itemId =
                item.type === "order"
                  ? `order-${item.data.id}`
                  : `shipment-${item.data.id}`;
              return (
                <li key={itemId}>
                  <DraggableKanbanCard
                    item={item}
                    columnId={id}
                    onClick={onItemClick ? () => onItemClick(item) : undefined}
                    disabled={isUpdating}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
