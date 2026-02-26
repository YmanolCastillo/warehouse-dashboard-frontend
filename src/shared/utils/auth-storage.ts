import type { User } from "../types/auth";

const TOKEN_KEY = "warehouse_token";
const USER_KEY = "warehouse_user";

export function setAuth(token: string, user: User): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  const u = sessionStorage.getItem(USER_KEY);
  return u ? (JSON.parse(u) as User) : null;
}

export function clearAuth(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}
