"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getSocket, disconnectSocket, reconnectSocket } from "./socket";
import { fetchOrders, fetchShipments } from "../api";
import type { Order } from "../types/order";
import type { Shipment } from "../types/shipment";

const POLLING_INTERVAL_MS = 30000;
const DISCONNECT_THRESHOLD_MS = 5000;

interface RealtimeContextValue {
  orders: Order[];
  shipments: Shipment[];
  isConnected: boolean;
  isOffline: boolean;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

const RealtimeContext = createContext<RealtimeContextValue | null>(null);

export function RealtimeProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const disconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  const refetch = useCallback(async () => {
    if (!navigator.onLine) return;
    setError(null);
    try {
      const [ordersData, shipmentsData] = await Promise.all([
        fetchOrders(),
        fetchShipments(),
      ]);
      if (mountedRef.current) {
        setOrders(ordersData);
        setShipments(shipmentsData);
        setError(null);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err : new Error(String(err)));
      }
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    refetch();
  }, [refetch]);

  // Network offline/online: show "Offline" when no internet, sync on reconnect
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleOffline = () => {
      setIsOffline(true);
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
        pollingRef.current = null;
      }
      if (disconnectTimerRef.current) {
        clearTimeout(disconnectTimerRef.current);
        disconnectTimerRef.current = null;
      }
    };

    const handleOnline = () => {
      setIsOffline(false);
      reconnectSocket();
      refetch();
    };

    setIsOffline(!navigator.onLine);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [refetch]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const s = getSocket();
    if (!s) return;

    const onConnect = () => {
      setIsConnected(true);
      if (disconnectTimerRef.current) {
        clearTimeout(disconnectTimerRef.current);
        disconnectTimerRef.current = null;
      }
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
        pollingRef.current = null;
      }
      refetch();
    };

    const onDisconnect = () => {
      setIsConnected(false);
      disconnectTimerRef.current = setTimeout(() => {
        if (navigator.onLine) {
          pollingRef.current = setInterval(refetch, POLLING_INTERVAL_MS);
        }
      }, DISCONNECT_THRESHOLD_MS);
    };

    s.on("connect", onConnect);
    s.on("disconnect", onDisconnect);

    if (s.connected) {
      setIsConnected(true);
    }

    s.on("orderCreated", (order: Order) => {
      setOrders((prev) => [...prev.filter((o) => o.id !== order.id), order]);
    });
    s.on("orderUpdated", (order: Order) => {
      setOrders((prev) =>
        prev.some((o) => o.id === order.id)
          ? prev.map((o) => (o.id === order.id ? order : o))
          : [...prev, order]
      );
    });
    s.on("orderDeleted", ({ id }: { id: string }) => {
      setOrders((prev) => prev.filter((o) => o.id !== id));
    });
    s.on("shipmentCreated", (shipment: Shipment) => {
      setShipments((prev) => [
        ...prev.filter((s) => s.id !== shipment.id),
        shipment,
      ]);
    });
    s.on("shipmentUpdated", (shipment: Shipment) => {
      setShipments((prev) =>
        prev.some((s) => s.id === shipment.id)
          ? prev.map((s) => (s.id === shipment.id ? shipment : s))
          : [...prev, shipment]
      );
    });
    s.on("shipmentDeleted", ({ id }: { id: string }) => {
      setShipments((prev) => prev.filter((s) => s.id !== id));
    });

    return () => {
      mountedRef.current = false;
      s.off("connect", onConnect);
      s.off("disconnect", onDisconnect);
      s.off("orderCreated");
      s.off("orderUpdated");
      s.off("orderDeleted");
      s.off("shipmentCreated");
      s.off("shipmentUpdated");
      s.off("shipmentDeleted");
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
        pollingRef.current = null;
      }
      if (disconnectTimerRef.current) {
        clearTimeout(disconnectTimerRef.current);
        disconnectTimerRef.current = null;
      }
      disconnectSocket();
    };
  }, [refetch]);

  const value: RealtimeContextValue = {
    orders,
    shipments,
    isConnected,
    isOffline,
    isLoading,
    error,
    refetch,
  };

  return (
    <RealtimeContext.Provider value={value}>{children}</RealtimeContext.Provider>
  );
}

export function useRealtimeData(): RealtimeContextValue {
  const ctx = useContext(RealtimeContext);
  if (!ctx) {
    throw new Error("useRealtimeData must be used within RealtimeProvider");
  }
  return ctx;
}
