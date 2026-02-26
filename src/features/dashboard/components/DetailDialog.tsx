"use client";

import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { KanbanItem } from "../../../shared/types/kanban";
import { formatDate, formatAging } from "@/shared/utils";
import { isAtRisk } from "../utils/isAtRisk";
import { AtRiskBadge } from "./AtRiskBadge";

interface DetailDialogProps {
  item: KanbanItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DetailDialog({ item, open, onOpenChange }: DetailDialogProps) {
  if (!item) return null;

  if (item.type === "order") {
    const order = item.data;
    const atRisk = isAtRisk(order);
    const units = order.units ?? 0;
    const pallets =
      Math.ceil(
        (order.lineItems?.reduce((s, li) => s + li.quantity, 0) || units) / 50,
      ) || 1;

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md sm:max-w-lg">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <DialogTitle>Order ID: {order.id.slice(0, 8)}</DialogTitle>
              {atRisk && <AtRiskBadge />}
            </div>
          </DialogHeader>
          <div className="mt-2 space-y-4">
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium text-muted-foreground">ID:</span>{" "}
                {order.id}
              </p>
              <p>
                <span className="font-medium text-muted-foreground">
                  Status:
                </span>{" "}
                {order.status}
              </p>
              <p>
                <span className="font-medium text-muted-foreground">
                  Units:
                </span>{" "}
                {units}
              </p>
              <p>
                <span className="font-medium text-muted-foreground">
                  Pallets:
                </span>{" "}
                {pallets}
              </p>
              {order.assignedUser && (
                <p>
                  <span className="font-medium text-muted-foreground">
                    Assigned:
                  </span>{" "}
                  {order.assignedUser}
                </p>
              )}
              {order.priorityScore != null && (
                <p>
                  <span className="font-medium text-muted-foreground">
                    Score:
                  </span>{" "}
                  {order.priorityScore}
                </p>
              )}
              <p>
                <span className="font-medium text-muted-foreground">
                  Created:
                </span>{" "}
                {formatAging(order.createdAt)}
              </p>
              {order.eta && (
                <p>
                  <span className="font-medium text-muted-foreground">
                    ETA:
                  </span>{" "}
                  {formatDate(order.eta)}
                </p>
              )}
              {order.auditPassRate != null && (
                <p>
                  <span className="font-medium text-muted-foreground">
                    Audit pass rate:
                  </span>{" "}
                  {order.auditPassRate}%
                </p>
              )}
              {order.slotUsagePercent != null && (
                <p>
                  <span className="font-medium text-muted-foreground">
                    Slot usage percentage:
                  </span>{" "}
                  {order.slotUsagePercent}%
                </p>
              )}
              {order.palletsInProgress != null && (
                <p>
                  <span className="font-medium text-muted-foreground">
                    Pallets in progress:
                  </span>{" "}
                  {order.palletsInProgress}
                </p>
              )}
              {order.availableLocations != null && (
                <p>
                  <span className="font-medium text-muted-foreground">
                    Available locations:
                  </span>{" "}
                  {order.availableLocations}
                </p>
              )}
            </div>

            {order.lineItems && order.lineItems.length > 0 && (
              <>
                <Separator />
                <div>
                  <h4 className="mb-2 font-medium">Line items</h4>
                  <ul className="space-y-1 text-sm">
                    {order.lineItems.map((li, i) => (
                      <li key={i}>
                        {li.item}: {li.quantity}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            <Separator />
            <Button
              asChild
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
            >
              <Link href={`/admin?edit=order&id=${order.id}`}>
                Go to Admin to edit
              </Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  const shipment = item.data;
  const atRisk = isAtRisk(shipment);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <DialogTitle>Shipment ID: {shipment.id.slice(0, 8)}</DialogTitle>
            {atRisk && <AtRiskBadge />}
          </div>
        </DialogHeader>
        <div className="mt-2 space-y-4">
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-medium text-muted-foreground">ID:</span>{" "}
              {shipment.id}
            </p>
            <p>
              <span className="font-medium text-muted-foreground">
                Carrier:
              </span>{" "}
              {shipment.carrier}
            </p>
            <p>
              <span className="font-medium text-muted-foreground">
                Pallets:
              </span>{" "}
              {shipment.pallets}
            </p>
            <p>
              <span className="font-medium text-muted-foreground">Dock:</span>{" "}
              {shipment.dock}
            </p>
            <p>
              <span className="font-medium text-muted-foreground">Estado:</span>{" "}
              {shipment.status}
            </p>
            <p>
              <span className="font-medium text-muted-foreground">Creado:</span>{" "}
              {formatAging(shipment.createdAt)}
            </p>
            <p>
              <span className="font-medium text-muted-foreground">ETA:</span>{" "}
              {formatDate(shipment.eta)}
            </p>
          </div>

          <Separator />
          <Button
            asChild
            variant="outline"
            size="sm"
            className="w-full sm:w-auto"
          >
            <Link href={`/admin?edit=shipment&id=${shipment.id}`}>
              Ir a Admin para editar
            </Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
