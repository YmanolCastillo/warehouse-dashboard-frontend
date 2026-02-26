import { apiClient } from "./client";
import type { Order } from "../types/order";
import type { Shipment } from "../types/shipment";
import type { Kpis } from "../types/kpis";

export async function fetchOrders(): Promise<Order[]> {
  const { data } = await apiClient.get<Order[]>("/orders");
  return data;
}

export async function fetchShipments(): Promise<Shipment[]> {
  const { data } = await apiClient.get<Shipment[]>("/shipments");
  return data;
}

export async function fetchMetrics(): Promise<Kpis> {
  const { data } = await apiClient.get<Kpis>("/metrics");
  return data;
}

export async function createOrder(payload: Omit<Order, "id" | "createdAt" | "updatedAt">): Promise<Order> {
  const { data } = await apiClient.post<Order>("/orders", payload);
  return data;
}

export async function updateOrder(id: string, payload: Partial<Order>): Promise<Order> {
  const { data } = await apiClient.put<Order>(`/orders/${id}`, payload);
  return data;
}

export async function deleteOrder(id: string): Promise<void> {
  await apiClient.delete(`/orders/${id}`);
}

export async function createShipment(payload: Omit<Shipment, "id" | "createdAt" | "updatedAt">): Promise<Shipment> {
  const { data } = await apiClient.post<Shipment>("/shipments", payload);
  return data;
}

export async function updateShipment(id: string, payload: Partial<Shipment>): Promise<Shipment> {
  const { data } = await apiClient.put<Shipment>(`/shipments/${id}`, payload);
  return data;
}

export async function deleteShipment(id: string): Promise<void> {
  await apiClient.delete(`/shipments/${id}`);
}
