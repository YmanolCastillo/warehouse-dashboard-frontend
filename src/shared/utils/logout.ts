import { clearAuth } from "./auth-storage";
import { disconnectSocket } from "../context/socket";

export function logout(): void {
  disconnectSocket();
  clearAuth();
  if (typeof window !== "undefined") {
    window.location.href = "/login";
  }
}
