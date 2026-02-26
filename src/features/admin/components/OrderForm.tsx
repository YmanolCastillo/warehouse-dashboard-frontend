"use client";

import { useForm, useFieldArray } from "react-hook-form";
import toast from "react-hot-toast";
import { useRealtimeData } from "@/shared/context";
import { createOrder, updateOrder } from "@/shared/api";
import type { LineItem } from "@/shared/types/order";
import { ORDER_STATUS_OPTIONS } from "../constants";
import type { OrderFormData, OrderFormProps } from "../types/forms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

export function OrderForm({ order, onSuccess, onCancel }: OrderFormProps) {
  const { refetch } = useRealtimeData();
  const isEdit = Boolean(order?.id);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormData>({
    defaultValues: order
      ? {
          status: order.status,
          units: order.units,
          lineItems:
            order.lineItems?.length > 0
              ? order.lineItems
              : [{ item: "", quantity: 1 }],
          assignedUser: order.assignedUser ?? "",
          eta: order.eta ? order.eta.slice(0, 16) : "",
          auditPassRate: order.auditPassRate ?? undefined,
          slotUsagePercent: order.slotUsagePercent ?? undefined,
          palletsInProgress: order.palletsInProgress ?? undefined,
          availableLocations: order.availableLocations ?? undefined,
        }
      : {
          status: "Receiving",
          units: 1,
          lineItems: [{ item: "", quantity: 1 }],
          assignedUser: "",
          eta: "",
          auditPassRate: undefined,
          slotUsagePercent: undefined,
          palletsInProgress: undefined,
          availableLocations: undefined,
        },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "lineItems",
  });

  const onSubmit = async (data: OrderFormData) => {
    try {
      const lineItems: LineItem[] = data.lineItems
        .filter((li) => li.item?.trim() && (li.quantity ?? 0) > 0)
        .map((li) => ({ item: li.item.trim(), quantity: li.quantity }));

      if (lineItems.length === 0) {
        toast.error("At least one valid line item required");
        return;
      }

      const payload = {
        status: data.status,
        units: data.units,
        lineItems,
        assignedUser: data.assignedUser?.trim() || undefined,
        eta: data.eta ? new Date(data.eta).toISOString() : undefined,
        auditPassRate:
          typeof data.auditPassRate === "number" &&
          !Number.isNaN(data.auditPassRate)
            ? data.auditPassRate
            : undefined,
        slotUsagePercent:
          typeof data.slotUsagePercent === "number" &&
          !Number.isNaN(data.slotUsagePercent)
            ? data.slotUsagePercent
            : undefined,
        palletsInProgress:
          typeof data.palletsInProgress === "number" &&
          !Number.isNaN(data.palletsInProgress)
            ? data.palletsInProgress
            : undefined,
        availableLocations:
          typeof data.availableLocations === "number" &&
          !Number.isNaN(data.availableLocations)
            ? data.availableLocations
            : undefined,
      };

      if (isEdit && order) {
        await updateOrder(order.id, payload);
        toast.success("Order updated");
      } else {
        await createOrder(payload);
        toast.success("Order created");
      }
      await refetch();
      onSuccess?.();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error saving");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >

      <div className="space-y-2">
        <Label htmlFor="status">Status *</Label>
        <Select
          id="status"
          {...register("status", { required: "Status is required" })}
        >
          {ORDER_STATUS_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
        {errors.status && (
          <p className="text-sm text-red-600">{errors.status.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="units">Units *</Label>
        <Input
          id="units"
          type="number"
          min={1}
          {...register("units", {
            required: "Units is required",
            min: { value: 1, message: "Units must be positive" },
          })}
        />
        {errors.units && (
          <p className="text-sm text-red-600">{errors.units.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Line Items * (min 1)</Label>
        <div className="space-y-2">
          {fields.map((field, i) => (
            <div key={field.id} className="flex flex-wrap gap-2">
              <Input
                placeholder="Item"
                className="flex-1 min-w-[120px]"
                {...register(`lineItems.${i}.item`, {
                  required: "Item required",
                })}
              />
              <Input
                type="number"
                min={1}
                placeholder="Qty"
                className="w-24"
                {...register(`lineItems.${i}.quantity`, {
                  required: "Quantity required",
                  min: { value: 1, message: "Must be at least 1" },
                  valueAsNumber: true,
                })}
              />
              <Button type="button" variant="outline" size="sm" onClick={() => remove(i)}>
                Remove
              </Button>
            </div>
          ))}
          <Button
            type="button"
            variant="link"
            size="sm"
            className="text-sm"
            onClick={() => append({ item: "", quantity: 1 })}
          >
            + Add line item
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="assignedUser">Assigned picker (optional)</Label>
        <Input id="assignedUser" type="text" {...register("assignedUser")} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="eta">ETA (optional)</Label>
        <Input id="eta" type="datetime-local" {...register("eta")} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="auditPassRate">Audit pass rate % (optional, 0–100)</Label>
        <Input
          id="auditPassRate"
          type="number"
          min={0}
          max={100}
          placeholder="e.g. 85"
          {...register("auditPassRate", {
            valueAsNumber: true,
            min: { value: 0, message: "0–100" },
            max: { value: 100, message: "0–100" },
          })}
        />
        {errors.auditPassRate && (
          <p className="text-sm text-red-600">{errors.auditPassRate.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="slotUsagePercent">Slot usage % (optional, 0–100)</Label>
        <Input
          id="slotUsagePercent"
          type="number"
          min={0}
          max={100}
          placeholder="e.g. 35"
          {...register("slotUsagePercent", {
            valueAsNumber: true,
            min: { value: 0, message: "0–100" },
            max: { value: 100, message: "0–100" },
          })}
        />
        {errors.slotUsagePercent && (
          <p className="text-sm text-red-600">{errors.slotUsagePercent.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="palletsInProgress">Pallets in progress (optional)</Label>
        <Input
          id="palletsInProgress"
          type="number"
          min={0}
          placeholder="e.g. 2"
          {...register("palletsInProgress", {
            valueAsNumber: true,
            min: { value: 0, message: "Min 0" },
          })}
        />
        {errors.palletsInProgress && (
          <p className="text-sm text-red-600">{errors.palletsInProgress.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="availableLocations">Available locations (optional)</Label>
        <Input
          id="availableLocations"
          type="number"
          min={0}
          placeholder="e.g. 48"
          {...register("availableLocations", {
            valueAsNumber: true,
            min: { value: 0, message: "Min 0" },
          })}
        />
        {errors.availableLocations && (
          <p className="text-sm text-red-600">{errors.availableLocations.message}</p>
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
