import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Jewellery Shop B2B platform.",
};

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-amber-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-1.5">
          <span className="text-2xl font-semibold tracking-tight text-zinc-900">
            GemVault
          </span>
          <span className="text-sm text-zinc-500">Jewellery Shop B2B platform</span>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}