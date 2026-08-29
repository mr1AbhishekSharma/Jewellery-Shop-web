"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormField, inputClasses } from "@/components/auth/FormField";
import { ApiError } from "@/lib/api";
import { authApi } from "@/lib/auth";
import { applyApiFieldErrors } from "@/lib/errors";
import { registerSchema, type RegisterFormValues } from "@/lib/validations";

export default function RegisterPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { full_name: "", email: "", phone_number: "" },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setFormError(null);

    try {
      const result = await authApi.register(values);
      router.push(`/register/success?email=${encodeURIComponent(values.email)}&message=${encodeURIComponent(result.message)}&warning=${encodeURIComponent(result.warning || "")}`);
    } catch (error) {
      if (error instanceof ApiError) {
        applyApiFieldErrors<RegisterFormValues>(error, setError);
        setFormError(error.message || "Account creation failed.");
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-zinc-900">Create your account</h1>
        <p className="mt-1 text-sm text-zinc-500">Register as a buyer on the B2B platform.</p>
      </div>

      {formError ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {formError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField label="Full name" htmlFor="full_name" error={errors.full_name?.message}>
          <input
            id="full_name"
            type="text"
            autoComplete="name"
            className={inputClasses}
            placeholder="Jane Doe"
            {...register("full_name")}
          />
        </FormField>

        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClasses}
            placeholder="you@company.com"
            {...register("email")}
          />
        </FormField>

        <FormField label="Phone number" htmlFor="phone_number" error={errors.phone_number?.message}>
          <input
            id="phone_number"
            type="tel"
            autoComplete="tel"
            className={inputClasses}
            placeholder="+919876543210"
            {...register("phone_number")}
          />
        </FormField>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <a href="/login" className="font-medium text-amber-600 hover:text-amber-700">
          Sign in
        </a>
      </p>
    </>
  );
}