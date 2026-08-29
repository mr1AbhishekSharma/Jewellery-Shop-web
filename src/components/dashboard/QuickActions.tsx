"use client";

import Link from "next/link";

interface QuickAction {
  label: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
  bgColor: string;
}

const actions: QuickAction[] = [
  {
    label: "Add Product",
    description: "Create a new product listing",
    href: "/products/new",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    ),
    color: "text-amber-600",
    bgColor: "bg-amber-50",
  },
  {
    label: "Create Order",
    description: "Place a new purchase order",
    href: "/orders/new",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
  },
  {
    label: "Invite Supplier",
    description: "Add a new supplier to your network",
    href: "/suppliers/invite",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    label: "View Reports",
    description: "Check analytics and reports",
    href: "/analytics",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
];

export function QuickActions() {
  return (
    <div className="rounded-xl bg-white border border-zinc-200 p-4">
      <h2 className="text-lg font-semibold text-zinc-900">Quick Actions</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {actions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="flex items-center gap-3 p-3 rounded-lg border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 transition-colors"
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.bgColor} ${action.color}`}>
              {action.icon}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-zinc-900 truncate">{action.label}</p>
              <p className="text-xs text-zinc-500 truncate">{action.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}