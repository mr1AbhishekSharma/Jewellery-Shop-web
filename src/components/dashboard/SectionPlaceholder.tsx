"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionPlaceholderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  primaryAction: { label: string; href: string; disabled?: boolean };
  secondaryActions?: { label: string; href: string; disabled?: boolean }[];
  features: string[];
}

export function SectionPlaceholder({
  title,
  description,
  icon,
  primaryAction,
  secondaryActions = [],
  features,
}: SectionPlaceholderProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            {icon}
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900">{title}</h1>
            <p className="mt-1 text-sm text-zinc-500 max-w-2xl">{description}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
          {secondaryActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={cn(
                "inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                action.disabled
                  ? "text-zinc-400 bg-zinc-100 cursor-not-allowed"
                  : "text-zinc-700 bg-zinc-50 hover:bg-zinc-100"
              )}
              aria-disabled={action.disabled}
            >
              {action.label}
            </Link>
          ))}
          <Link
            href={primaryAction.href}
            className={cn(
              "inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors",
              primaryAction.disabled
                ? "text-white bg-amber-400 cursor-not-allowed"
                : "text-white bg-amber-600 hover:bg-amber-700"
            )}
            aria-disabled={primaryAction.disabled}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {primaryAction.label}
          </Link>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-zinc-200 p-6">
        <h2 className="text-lg font-medium text-zinc-900">Available Features</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <svg className="flex h-5 w-5 shrink-0 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-zinc-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl bg-zinc-50 p-6 text-center">
        <svg className="mx-auto h-12 w-12 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-zinc-900">Coming Soon</h3>
        <p className="mt-2 text-sm text-zinc-500">
          This section is under development. Check back soon for full functionality.
        </p>
      </div>
    </div>
  );
}