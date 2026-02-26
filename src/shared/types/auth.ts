export type UserRole = "viewer" | "admin";

export interface User {
  id: string;
  username: string;
  role: UserRole;
}

export interface LoginResponse {
  access_token: string;
  user: User;
}

export interface LoginRequest {
  username: string;
  password: string;
}
