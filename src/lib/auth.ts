import { apiFetch } from "@/lib/api";
import type { LoginInput, LoginResult, RegisterInput, RegisterResult, User } from "@/types/auth";

/**
 * Auth API client. Endpoints are proxied same-origin via the `/api/*` rewrite,
 * so the Django backend's HttpOnly `access_token` / `refresh_token` cookies are
 * stored on this origin automatically.
 *
 * Contract: POST /api/auth/{login,register,refresh,logout} + GET /api/auth/me
 * (backend endpoints to be wired to match).
 */
export const authApi = {
  async login(input: LoginInput): Promise<LoginResult> {
    return apiFetch<LoginResult>("/auth/login/", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async register(input: RegisterInput): Promise<RegisterResult> {
    return apiFetch<RegisterResult>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async refresh(): Promise<void> {
    await apiFetch<void>("/auth/refresh/", { method: "POST" });
  },

  async logout(): Promise<void> {
    await apiFetch<void>("/auth/logout/", { method: "POST" });
  },

  async me(): Promise<User> {
    return apiFetch<User>("/auth/me/");
  },
};