import { apiClient } from "@/lib/api/client";
import type { AuthResponse, LoginRequest, RegisterRequest, VerifyEmailRequest } from "@/types";

export async function login(data: LoginRequest): Promise<AuthResponse> {
  const res = await apiClient.post<AuthResponse>("/api/v1/auth/login", data);
  return res.data;
}

export async function register(data: RegisterRequest): Promise<AuthResponse> {
  const res = await apiClient.post<AuthResponse>("/api/v1/auth/register", data);
  return res.data;
}

export async function verifyEmail(data: VerifyEmailRequest): Promise<void> {
  await apiClient.post("/api/v1/auth/verify-email", data);
}

export async function forgotPassword(data: { email: string }): Promise<void> {
  await apiClient.post("/api/v1/auth/forgot-password", data);
}

export async function resetPassword(data: { token: string; password: string }): Promise<void> {
  await apiClient.post("/api/v1/auth/reset-password", data);
}
