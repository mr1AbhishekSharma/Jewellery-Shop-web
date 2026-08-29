"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { FormField, inputClasses } from "@/components/auth/FormField";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";
import { authApi } from "@/lib/auth";
import { applyApiFieldErrors } from "@/lib/errors";
import { setPasswordSchema, type SetPasswordFormValues } from "@/lib/validations";

export default function SetPasswordPage() {
  const params = useParams();
  const { setUser } = useAuth();
  const uid = params.uid as string;
  const token = params.token as string;

  const [formError, setFormError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SetPasswordFormValues>({
    resolver: zodResolver(setPasswordSchema),
    defaultValues: { uid, token, password: "", password_confirm: "" },
  });

  const onSubmit = async (values: SetPasswordFormValues) => {
    setFormError(null);

    try {
      const result = await authApi.setPassword(values);
      setUser(result.user);
      setIsSuccess(true);
    } catch (error) {
      if (error instanceof ApiError) {
        applyApiFieldErrors<SetPasswordFormValues>(error, setError);
        setFormError(error.message || "Failed to set password.");
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center">
        <div className="mb-4 flex justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-xl text-emerald-600">
            ✓
          </span>
        </div>
        <h1 className="text-xl font-semibold text-zinc-900">Password set successfully</h1>
        <p className="mt-1 text-sm text-zinc-500">You are now signed in.</p>
        <Link
          href="/"
          className="mt-6 inline-block w-full rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Continue to dashboard
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-zinc-900">Set your password</h1>
        <p className="mt-1 text-sm text-zinc-500">Enter your new password to complete account setup.</p>
      </div>

      {formError ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {formError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <input type="hidden" {...register("uid")} />
        <input type="hidden" {...register("token")} />

        <FormField label="New password" htmlFor="password" error={errors.password?.message}>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className={inputClasses}
            placeholder="At least 8 characters"
            {...register("password")}
          />
        </FormField>

        <FormField label="Confirm password" htmlFor="password_confirm" error={errors.password_confirm?.message}>
          <input
            id="password_confirm"
            type="password"
            autoComplete="new-password"
            className={inputClasses}
            placeholder="Confirm your password"
            {...register("password_confirm")}
          />
        </FormField>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Setting password…" : "Set password"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        <Link href="/login" className="font-medium text-amber-600 hover:text-amber-700">
          Back to sign in
        </Link>
      </p>
    </>
  );
}