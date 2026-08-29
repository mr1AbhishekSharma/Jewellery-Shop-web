"use client";

import Link from "next/link";
import { Order } from "@/types/dashboard";

interface RecentActivityProps {
  orders: Order[];
}

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function getStatusColor(status: string): string {
  switch (status) {
    case "pending":
      return "bg-amber-100 text-amber-700";
    case "confirmed":
      return "bg-blue-100 text-blue-700";
    case "processing":
      return "bg-purple-100 text-purple-700";
    case "shipped":
      return "bg-indigo-100 text-indigo-700";
    case "delivered":
      return "bg-emerald-100 text-emerald-700";
    case "cancelled":
      return "bg-red-100 text-red-700";
    case "refunded":
      return "bg-zinc-100 text-zinc-700";
    default:
      return "bg-zinc-100 text-zinc-700";
  }
}

export function RecentActivity({ orders }: RecentActivityProps) {
  if (orders.length === 0) {
    return (
      <div className="rounded-xl bg-white border border-zinc-200 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900">Recent Activity</h2>
          <Link
            href="/orders"
            className="text-sm font-medium text-amber-600 hover:text-amber-700 hidden sm:block"
          >
            View all
          </Link>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center py-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100">
            <svg className="h-6 w-6 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <p className="mt-3 text-sm text-zinc-500">No recent orders</p>
          <p className="mt-1 text-xs text-zinc-400">Activity will appear here as orders come in</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white border border-zinc-200 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900">Recent Orders</h2>
        <Link
          href="/orders"
          className="text-sm font-medium text-amber-600 hover:text-amber-700 hidden sm:block"
        >
          View all
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {orders.map((order) => (
          <Link
            key={order.id}
            href={`/orders/${order.id}`}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-50 transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-zinc-900 truncate">{order.order_number}</p>
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-zinc-500 truncate">
                {order.user_name || order.email} • {order.item_count} item{order.item_count !== 1 ? "s" : ""} • {order.currency} {Number(order.total).toLocaleString()}
              </p>
            </div>
            <time className="text-xs text-zinc-400 whitespace-nowrap">{formatRelativeTime(order.created_at)}</time>
          </Link>
        ))}
      </div>

      <Link
        href="/orders"
        className="mt-4 block w-full text-center px-4 py-2 text-sm font-medium text-amber-600 bg-amber-50 rounded-lg hover:bg-amber-100 sm:hidden"
      >
        View all orders
      </Link>
    </div>
  );
}