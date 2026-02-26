import type { Order } from "@/shared/types/order";
import type { Shipment } from "@/shared/types/shipment";
import type { Kpis } from "@/shared/types/kpis";

export function computeKpisFromData(orders: Order[], shipments: Shipment[]): Kpis {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const totalOrdersToday = orders.filter((o) => new Date(o.createdAt) >= todayStart).length;

  const totalUnits = orders.reduce((sum, o) => sum + o.units, 0);

  const orderPallets = orders.reduce((sum, o) => {
    const pallets = Math.ceil((o.lineItems?.reduce((s, li) => s + li.quantity, 0) || o.units) / 50);
    return sum + Math.max(pallets, 1);
  }, 0);
  const shipmentPallets = shipments.reduce((sum, s) => sum + s.pallets, 0);
  const totalPallets = orderPallets + shipmentPallets;

  const itemsWithEta = [...orders, ...shipments].filter((i) => i.eta);
  const onTimeCount = itemsWithEta.filter((i) => new Date(i.eta!) >= now).length;
  const percentOnTime =
    itemsWithEta.length === 0 ? 100 : Math.round((onTimeCount / itemsWithEta.length) * 100);

  return {
    totalOrdersToday,
    totalUnits,
    totalPallets,
    percentOnTime,
  };
}
