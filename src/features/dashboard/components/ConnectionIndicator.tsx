"use client";

import { useRealtimeData } from "@/shared/context";
import { Wifi, WifiOff, RefreshCw } from "lucide-react";

export function ConnectionIndicator() {
  const { isConnected, isOffline } = useRealtimeData();

  const showOffline = isOffline || !isConnected;

  return (
    <span
      className={`flex items-center gap-2 rounded-full px-2.5 py-1 pt-1 text-xs font-medium transition-colors duration-200 ${
        !showOffline
          ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
          : "bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400"
      }`}
      aria-label={
        isOffline
          ? "Sin conexión a internet"
          : !isConnected
            ? "Reconectando… Datos se sincronizarán al volver"
            : "Conectado en tiempo real"
      }
      role="status"
      title={
        isOffline
          ? "Sin conexión a internet. Los datos se sincronizarán al volver."
          : !isConnected
            ? "Reconectando… Los datos se sincronizarán al volver."
            : "Conectado en tiempo real"
      }
    >
      {!showOffline ? (
        <>
          <Wifi className="size-3.5 shrink-0" aria-hidden />
          Online
        </>
      ) : isOffline ? (
        <>
          <WifiOff className="size-3.5 shrink-0" aria-hidden />
          Offline
        </>
      ) : (
        <>
          <RefreshCw className="size-3.5 shrink-0 animate-spin" aria-hidden />
          Sincronizando…
        </>
      )}
    </span>
  );
}
