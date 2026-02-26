"use client";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useRealtimeData } from "@/shared/context";
import { createShipment, updateShipment } from "@/shared/api";
import type { ShipmentFormProps } from "@/shared/types/shipment";
import { SHIPMENT_STATUS_OPTIONS } from "../constants";
import type { ShipmentFormData } from "../types/forms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

export function ShipmentForm({
  shipment,
  onSuccess,
  onCancel,
}: ShipmentFormProps) {
  const { refetch } = useRealtimeData();
  const isEdit = Boolean(shipment?.id);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ShipmentFormData>({
    defaultValues: shipment
      ? {
          carrier: shipment.carrier,
          eta: shipment.eta ? shipment.eta.slice(0, 16) : "",
          pallets: shipment.pallets,
          dock: shipment.dock,
          status: shipment.status,
        }
      : {
          carrier: "",
          eta: "",
          pallets: 1,
          dock: "",
          status: "Scheduled",
        },
  });

  const onSubmit = async (data: ShipmentFormData) => {
    try {
      const payload = {
        carrier: data.carrier.trim(),
        eta: data.eta
          ? new Date(data.eta).toISOString()
          : new Date().toISOString(),
        pallets: data.pallets,
        dock: data.dock.trim(),
        status: data.status,
      };

      if (isEdit && shipment) {
        await updateShipment(shipment.id, payload);
        toast.success("Shipment updated");
      } else {
        await createShipment(payload);
        toast.success("Shipment created");
      }
      await refetch();
      onSuccess?.();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error saving");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="space-y-2">
        <Label htmlFor="carrier">Carrier *</Label>
        <Input
          id="carrier"
          type="text"
          {...register("carrier", { required: "Carrier is required" })}
        />
        {errors.carrier && (
          <p className="text-sm text-red-600">{errors.carrier.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="eta">ETA</Label>
        <Input id="eta" type="datetime-local" {...register("eta")} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="pallets">Pallets *</Label>
        <Input
          id="pallets"
          type="number"
          min={1}
          {...register("pallets", {
            required: "Pallets is required",
            min: { value: 1, message: "Pallets must be positive" },
          })}
        />
        {errors.pallets && (
          <p className="text-sm text-red-600">{errors.pallets.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="dock">Dock *</Label>
        <Input
          id="dock"
          type="text"
          {...register("dock", { required: "Dock is required" })}
        />
        {errors.dock && (
          <p className="text-sm text-red-600">{errors.dock.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status *</Label>
        <Select
          id="status"
          {...register("status", { required: "Status is required" })}
        >
          {SHIPMENT_STATUS_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
        {errors.status && (
          <p className="text-sm text-red-600">{errors.status.message}</p>
        )}
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save"}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
