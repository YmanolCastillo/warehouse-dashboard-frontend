import { io, type Socket } from "socket.io-client";
import { getToken } from "../utils/auth-storage";

let socket: Socket | null = null;

function getWsUrl(): string {
  if (typeof window === "undefined") return "";
  return (
    process.env.NEXT_PUBLIC_WS_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    window.location.origin
  );
}

export function getSocket(): Socket | null {
  if (typeof window === "undefined") return null;

  const token = getToken();
  if (!token) return null;

  if (socket?.connected) return socket;

  const url = getWsUrl();
  if (!url) return null;

  socket = io(url, {
    path: "/socket.io",
    transports: ["websocket", "polling"],
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    auth: { token },
  });

  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

/** Force reconnect when back online. Call from online event handler. */
export function reconnectSocket(): void {
  const s = getSocket();
  if (s && !s.connected) {
    s.connect();
  }
}
