import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api";
import type { AuthResponse, LoginRequest, RegisterRequest } from "@/types/auth";

export async function login(credentials: LoginRequest) {
  return apiClient.post<ApiResponse<AuthResponse>>("/auth/login", credentials);
}

export async function register(data: RegisterRequest) {
  return apiClient.post<ApiResponse<AuthResponse>>("/auth/register", data);
}

export async function refreshToken(refreshToken: string) {
  return apiClient.post<ApiResponse<{ tokens: AuthResponse["tokens"] }>>(
    "/auth/refresh",
    { refresh_token: refreshToken }
  );
}

export async function logout() {
  return apiClient.post<void>("/auth/logout");
}

export async function oauthGoogle(params: {
  provider: string;
  providerToken: string;
  idToken?: string;
}) {
  return apiClient.post<ApiResponse<AuthResponse>>("/auth/oauth", params);
}

export async function oauthApple(params: {
  provider: string;
  providerToken: string;
  idToken?: string;
}) {
  return apiClient.post<ApiResponse<AuthResponse>>("/auth/oauth", params);
}
