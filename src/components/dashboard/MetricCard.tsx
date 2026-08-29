"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend?: { value: string; label: string };
  href?: string;
}

export function MetricCard({ label, value, icon, trend, href }: MetricCardProps) {
  const content = (
    <div className={cn("group relative p-4 rounded-xl bg-white border border-zinc-200 transition-colors", href && "hover:border-zinc-300 cursor-pointer")}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-zinc-900">{value}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600 group-hover:bg-amber-100 group-hover:text-amber-700 transition-colors">
          {icon}
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1 text-sm text-zinc-500">
          <span className="font-medium text-emerald-600">{trend.value}</span>
          <span>{trend.label}</span>
        </div>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}