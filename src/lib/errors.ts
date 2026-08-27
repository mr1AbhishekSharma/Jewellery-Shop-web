import type { ApiError } from "@/lib/api";
import type { FieldPath, UseFormSetError } from "react-hook-form";

/**
 * Maps backend `errors` (DRF serializer errors, keyed by field name) onto
 * react-hook-form field errors. Ignores unknown/non-field errors — the caller
 * surfaces those as a general form error.
 */
export function applyApiFieldErrors<T extends Record<string, unknown>>(
  error: ApiError,
  setError: UseFormSetError<T>,
): void {
  if (!error.errors) return;

  for (const [key, value] of Object.entries(error.errors)) {
    const message = Array.isArray(value) ? value[0] : value;
    if (typeof message === "string") {
      setError(key as FieldPath<T>, { message });
    }
  }
}