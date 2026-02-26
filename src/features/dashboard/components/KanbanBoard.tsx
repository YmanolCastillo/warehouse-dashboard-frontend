"use client";

import { useCallback, useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useRealtimeData } from "@/shared/context";
import { updateOrder, updateShipment } from "@/shared/api";
import toast from "react-hot-toast";
import { groupByStatus } from "../utils/groupByStatus";
import {
  columnToOrderStatus,
  columnToShipmentStatus,
} from "../utils/columnToStatus";
import { KANBAN_COLUMNS } from "../constants";
import { KanbanColumn } from "./KanbanColumn";
import { DetailDialog } from "./DetailDialog";
import { getItemId } from "./DraggableKanbanCard";
import { KanbanCardPreview } from "./KanbanCardPreview";
import type { KanbanColumnId, KanbanItem } from "@/shared/types/kanban";

const COLUMN_IDS: KanbanColumnId[] = [
  "Receiving",
  "Put Away",
  "Picking",
  "Pre-Ship Audit",
  "Outbound",
];

function isColumnId(id: string): id is KanbanColumnId {
  return COLUMN_IDS.includes(id as KanbanColumnId);
}

export function KanbanBoard() {
  const { orders, shipments, refetch } = useRealtimeData();
  const [selectedItem, setSelectedItem] = useState<KanbanItem | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<KanbanItem | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<KanbanColumnId | null>(
    null,
  );
  const [isUpdating, setIsUpdating] = useState(false);

  const grouped = useMemo(
    () => groupByStatus(orders, shipments),
    [orders, shipments],
  );

  const itemToColumn = useMemo(() => {
    const map = new Map<string, KanbanColumnId>();
    for (const colId of COLUMN_IDS) {
      for (const item of grouped[colId]) {
        map.set(getItemId(item), colId);
      }
    }
    return map;
  }, [grouped]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const item = event.active.data.current?.item as KanbanItem | undefined;
    const fromColumn = event.active.data.current?.fromColumnId as
      | KanbanColumnId
      | undefined;
    if (item && fromColumn) {
      setActiveItem(item);
      setActiveColumnId(fromColumn);
    }
  }, []);

  const handleDragCancel = useCallback(() => {
    setActiveItem(null);
    setActiveColumnId(null);
  }, []);

  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over) return;
      const overId = String(over.id);
      const toColumn = isColumnId(overId) ? overId : itemToColumn.get(overId);
      if (!toColumn) return;
      const fromColumn = active.data.current?.fromColumnId as
        | KanbanColumnId
        | undefined;
      const item = active.data.current?.item as KanbanItem | undefined;
      if (!fromColumn || !item || fromColumn === toColumn) return;

      setActiveItem(null);
      setActiveColumnId(null);
      setIsUpdating(true);
      try {
        if (item.type === "order") {
          await updateOrder(item.data.id, {
            status: columnToOrderStatus(toColumn),
          });
          toast.success("Order updated");
        } else {
          await updateShipment(item.data.id, {
            status: columnToShipmentStatus(toColumn),
          });
          toast.success("Shipment updated");
        }
        await refetch();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Failed to update");
      } finally {
        setIsUpdating(false);
      }
    },
    [itemToColumn, refetch],
  );

  const handleItemClick = (item: KanbanItem) => {
    setSelectedItem(item);
    setDetailOpen(true);
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <section
          className="overflow-x-auto pb-4"
          aria-label="Operational Kanban columns"
        >
          <div className="flex min-w-0 gap-3 sm:gap-4">
            {KANBAN_COLUMNS.map(({ id, title }) => (
              <KanbanColumn
                key={id}
                id={id}
                title={title}
                items={grouped[id]}
                onItemClick={handleItemClick}
                isUpdating={isUpdating}
              />
            ))}
          </div>
        </section>
        <DragOverlay
          dropAnimation={{
            duration: 200,
            easing: "cubic-bezier(0.18, 0.67, 0.6, 1.22)",
          }}
        >
          {activeItem && activeColumnId ? (
            <div className="rotate-1 cursor-grabbing opacity-95 shadow-2xl ring-2 ring-warehouse-operational/30">
              <KanbanCardPreview item={activeItem} columnId={activeColumnId} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
      <DetailDialog
        item={selectedItem}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </>
  );
}
