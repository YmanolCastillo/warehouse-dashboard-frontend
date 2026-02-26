import { apiClient } from "./client";
import type { LoginRequest, LoginResponse } from "../types/auth";
import { setAuth } from "../utils/auth-storage";

export async function login(
  credentials: LoginRequest
): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>(
    "/auth/login",
    credentials
  );
  setAuth(data.access_token, data.user);
  return data;
}
