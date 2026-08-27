/**
 * Response envelope used by the Django backend (GemVault.custom_response.CustomResponse).
 * Every endpoint returns this shape: { success, message, data, errors, status }.
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
  errors: Record<string, unknown> | null;
  status: number;
}

export interface ApiErrorPayload {
  message: string;
  status: number;
  errors: Record<string, unknown> | null;
}