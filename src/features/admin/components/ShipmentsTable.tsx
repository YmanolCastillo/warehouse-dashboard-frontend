"use client";

import toast from "react-hot-toast";
import { useRealtimeData } from "@/shared/context";
import { deleteShipment } from "@/shared/api";
import type { Shipment } from "@/shared/types/shipment";
import { Button } from "@/components/ui/button";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";

interface ShipmentsTableProps {
  onEdit?: (shipment: Shipment) => void;
}

export function ShipmentsTable({ onEdit }: ShipmentsTableProps) {
  const { shipments, refetch } = useRealtimeData();

  const handleDelete = async (shipment: Shipment) => {
    try {
      await deleteShipment(shipment.id);
      toast.success("Shipment successfully deleted");
      await refetch();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error deleting shipment",
      );
    }
  };

  if (shipments.length === 0) {
    return (
      <p className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 text-center text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800">
        No shipments found. Create a new one.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-700">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
          <tr>
            <th className="px-4 py-3 font-medium">ID</th>
            <th className="px-4 py-3 font-medium">Carrier</th>
            <th className="px-4 py-3 font-medium">Pallets</th>
            <th className="px-4 py-3 font-medium">Dock</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((shipment) => (
            <tr
              key={shipment.id}
              className="border-b border-zinc-100 dark:border-zinc-700"
            >
              <td className="px-4 py-3 font-mono text-xs">
                {shipment.id.slice(0, 8)}
              </td>
              <td className="px-4 py-3">{shipment.carrier}</td>
              <td className="px-4 py-3">{shipment.pallets}</td>
              <td className="px-4 py-3">{shipment.dock}</td>
              <td className="px-4 py-3">{shipment.status}</td>
              <td className="flex gap-2 px-4 py-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit?.(shipment)}
                >
                  Edit
                </Button>
                <DeleteConfirmDialog
                  trigger={
                    <Button type="button" variant="destructive" size="sm">
                      Delete
                    </Button>
                  }
                  title={`Delete shipment ${shipment.id.slice(0, 8)}?`}
                  description="This action cannot be undone. The shipment will be permanently deleted."
                  onConfirm={() => handleDelete(shipment)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
