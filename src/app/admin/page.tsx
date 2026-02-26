"use client";

import { Suspense, useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { OrderForm } from "@/features/admin/components/OrderForm";
import { ShipmentForm } from "@/features/admin/components/ShipmentForm";
import { OrdersTable } from "@/features/admin/components/OrdersTable";
import { ShipmentsTable } from "@/features/admin/components/ShipmentsTable";
import { FormSheet } from "@/shared/components/FormSheet";
import { useRealtimeData } from "@/shared/context";
import { getUser } from "@/shared/utils/auth-storage";
import { Button } from "@/components/ui/button";
import type { Order } from "@/shared/types/order";
import type { Shipment } from "@/shared/types/shipment";

type FormType = "order" | "shipment" | null;

function AdminContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formOpen, setFormOpen] = useState(false);
  const [formType, setFormType] = useState<FormType>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [editingShipment, setEditingShipment] = useState<Shipment | null>(null);

  const { orders, shipments } = useRealtimeData();
  const urlHandled = useRef(false);

  useEffect(() => {
    if (getUser()?.role !== "admin") router.replace("/");
  }, [router]);

  const openOrderForm = (order?: Order | null) => {
    setEditingOrder(order ?? null);
    setEditingShipment(null);
    setFormType("order");
    setFormOpen(true);
  };

  const openShipmentForm = (shipment?: Shipment | null) => {
    setEditingShipment(shipment ?? null);
    setEditingOrder(null);
    setFormType("shipment");
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setFormType(null);
    setEditingOrder(null);
    setEditingShipment(null);
  };

  useEffect(() => {
    if (urlHandled.current) return;
    const edit = searchParams.get("edit");
    const id = searchParams.get("id");
    if (!edit || !id) return;
    if (edit === "order") {
      const order = orders.find((o) => o.id === id);
      if (order) {
        urlHandled.current = true;
        queueMicrotask(() => {
          setEditingOrder(order);
          setEditingShipment(null);
          setFormType("order");
          setFormOpen(true);
        });
      }
    } else if (edit === "shipment") {
      const shipment = shipments.find((s) => s.id === id);
      if (shipment) {
        urlHandled.current = true;
        queueMicrotask(() => {
          setEditingShipment(shipment);
          setEditingOrder(null);
          setFormType("shipment");
          setFormOpen(true);
        });
      }
    }
  }, [searchParams, orders, shipments]);

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-zinc-950">
      <main className="flex-1 space-y-8 p-4 sm:p-6">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          Admin
        </h1>
        <section>
          <div className="mb-4 flex flex-wrap gap-2">
            <Button type="button" onClick={() => openOrderForm()}>
              + New order
            </Button>
            <Button type="button" onClick={() => openShipmentForm()}>
              + New shipment
            </Button>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold">Orders</h2>
          <OrdersTable onEdit={openOrderForm} />
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold">Shipments</h2>
          <ShipmentsTable onEdit={openShipmentForm} />
        </section>
      </main>

      {formType === "order" && (
        <FormSheet
          open={formOpen}
          onOpenChange={(open) => !open && closeForm()}
          title={editingOrder ? "Edit order" : "New order"}
        >
          <OrderForm
            order={editingOrder ?? undefined}
            onSuccess={closeForm}
            onCancel={closeForm}
          />
        </FormSheet>
      )}

      {formType === "shipment" && (
        <FormSheet
          open={formOpen}
          onOpenChange={(open) => !open && closeForm()}
          title={editingShipment ? "Edit shipment" : "New shipment"}
        >
          <ShipmentForm
            shipment={editingShipment ?? undefined}
            onSuccess={closeForm}
            onCancel={closeForm}
          />
        </FormSheet>
      )}
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminPageFallback />}>
      <AdminContent />
    </Suspense>
  );
}

function AdminPageFallback() {
  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}
