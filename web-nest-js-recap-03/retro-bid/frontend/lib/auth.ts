import { apiRequest } from "@/lib/api";
import type { User } from "@/types/user";

// These endpoint paths and response shapes are placeholders.
// Adapt them to the routes and DTOs implemented by your NestJS backend.

export async function loginRequest(username: string, password: string): Promise<User> {
  const response = await apiRequest<{ user: User }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  return response.user;
}

export async function getCurrentUser(): Promise<User> {
  return apiRequest<User>("/auth/profile");
}

export async function logoutRequest(): Promise<void> {
  await apiRequest<void>("/auth/logout", { method: "POST" });
}
