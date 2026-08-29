import type { ApiResponse } from "@/types/api";

export class ApiError extends Error {
  readonly status: number;
  readonly errors: Record<string, unknown> | null;

  constructor(message: string, status: number, errors: Record<string, unknown> | null = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

const API_PREFIX = "/api";

/**
 * Thin fetch wrapper for the Django backend.
 *
 * Requests are same-origin (the backend is reached via the `/api/*` rewrite in
 * next.config.ts), so HttpOnly auth cookies set by Django are persisted on this
 * origin automatically — no manual credentials handling needed.
 */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_PREFIX}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });

  if (response.status === 204) {
    return undefined as T;
  }

  let payload: ApiResponse<T>;
  try {
    payload = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError(
      `Received a non-JSON response from the API (HTTP ${response.status}).`,
      response.status,
    );
  }

  if (!response.ok || payload.success === false) {
    throw new ApiError(payload.message || "Something went wrong.", payload.status ?? response.status, payload.errors);
  }

  return payload.data as T;
}