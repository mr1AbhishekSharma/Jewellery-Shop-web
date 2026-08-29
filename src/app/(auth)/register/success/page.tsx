"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function RegisterSuccessPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const message = searchParams.get("message") || "Account created successfully. Please check your email to set your password.";
  const warning = searchParams.get("warning") || undefined;

  return (
    <div className="text-center">
      <div className="mb-4 flex justify-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-xl text-emerald-600">
          ✓
        </span>
      </div>
      <h1 className="text-xl font-semibold text-zinc-900">Check your email</h1>
      <p className="mt-1 text-sm text-zinc-500">
        {message} <strong>{email}</strong>.
      </p>
      {warning && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-700">
          {warning}
        </div>
      )}
      <Link
        href="/login"
        className="mt-6 inline-block w-full rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
      >
        Go to sign in
      </Link>
    </div>
  );
}