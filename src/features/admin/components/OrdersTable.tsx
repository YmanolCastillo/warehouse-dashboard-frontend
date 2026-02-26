"use client";

import toast from "react-hot-toast";
import { useRealtimeData } from "@/shared/context";
import { deleteOrder } from "@/shared/api";
import type { Order } from "@/shared/types/order";
import { Button } from "@/components/ui/button";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";

interface OrdersTableProps {
  onEdit?: (order: Order) => void;
}

export function OrdersTable({ onEdit }: OrdersTableProps) {
  const { orders, refetch } = useRealtimeData();

  const handleDelete = async (order: Order) => {
    try {
      await deleteOrder(order.id);
      toast.success("Order deleted");
      await refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error deleting order");
    }
  };

  if (orders.length === 0) {
    return (
      <p className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 text-center text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800">
        No orders found. Create a new one.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-700">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
          <tr>
            <th className="px-4 py-3 font-medium">ID</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Units</th>
            <th className="px-4 py-3 font-medium">Assigned</th>
            <th className="px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-b border-zinc-100 dark:border-zinc-700"
            >
              <td className="px-4 py-3 font-mono text-xs">
                {order.id.slice(0, 8)}
              </td>
              <td className="px-4 py-3">{order.status}</td>
              <td className="px-4 py-3">{order.units}</td>
              <td className="px-4 py-3">{order.assignedUser ?? "-"}</td>
              <td className="flex gap-2 px-4 py-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit?.(order)}
                >
                  Edit
                </Button>
                <DeleteConfirmDialog
                  trigger={
                    <Button type="button" variant="destructive" size="sm">
                      Delete
                    </Button>
                  }
                  title={`Delete order ${order.id.slice(0, 8)}?`}
                  description="This action cannot be undone. The order will be deleted permanently."
                  onConfirm={() => handleDelete(order)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
