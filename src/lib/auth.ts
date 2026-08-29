import { apiFetch } from "@/lib/api";
import type {
  LoginInput,
  LoginResult,
  RegisterInput,
  RegisterResult,
  SetPasswordInput,
  SetPasswordResult,
  UpdateProfileInput,
  ChangePasswordInput,
  ChangePasswordResult,
  UploadAvatarResult,
  DeleteAccountResult,
  User,
} from "@/types/auth";

/**
 * Auth API client. Endpoints are proxied same-origin via the `/api/*` rewrite,
 * so the Django backend's HttpOnly `access_token` / `refresh_token` cookies are
 * stored on this origin automatically.
 *
 * Contract: POST /api/auth/{login,register,set-password,change-password,refresh,logout} + GET/PATCH/DELETE /api/auth/me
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

  async setPassword(input: SetPasswordInput): Promise<SetPasswordResult> {
    return apiFetch<SetPasswordResult>("/auth/set-password/", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async updateProfile(input: UpdateProfileInput): Promise<User> {
    return apiFetch<User>("/auth/me/", {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },

  async changePassword(input: ChangePasswordInput): Promise<ChangePasswordResult> {
    return apiFetch<ChangePasswordResult>("/auth/change-password/", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  async uploadAvatar(file: File): Promise<UploadAvatarResult> {
    const formData = new FormData();
    formData.append("profile_image", file);
    return apiFetch<UploadAvatarResult>("/auth/me/avatar/", {
      method: "POST",
      body: formData,
    });
  },

  async deleteAccount(): Promise<DeleteAccountResult> {
    return apiFetch<DeleteAccountResult>("/auth/me/", {
      method: "DELETE",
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