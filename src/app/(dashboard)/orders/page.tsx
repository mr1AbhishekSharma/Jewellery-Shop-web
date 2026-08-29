"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { dashboardApi } from "@/lib/dashboard";
import { Order, OrderFilters } from "@/types/dashboard";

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

function getPaymentStatusColor(status: string): string {
  switch (status) {
    case "paid":
      return "bg-emerald-100 text-emerald-700";
    case "pending":
      return "bg-amber-100 text-amber-700";
    case "failed":
      return "bg-red-100 text-red-700";
    case "refunded":
      return "bg-zinc-100 text-zinc-700";
    default:
      return "bg-zinc-100 text-zinc-700";
  }
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ count: 0, next: null as string | null, previous: null as string | null });
  const [filters, setFilters] = useState<OrderFilters>({
    status: searchParams.get("status") || undefined,
    payment_status: searchParams.get("payment_status") || undefined,
    page: Number(searchParams.get("page")) || 1,
    page_size: 10,
  });

  useEffect(() => {
    async function fetchOrders() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await dashboardApi.orders.list(filters);
        if (response.success && response.data) {
          setOrders(response.data.results);
          setPagination({
            count: response.data.count,
            next: response.data.next,
            previous: response.data.previous,
          });
        } else {
          setError(response.message || "Failed to fetch orders");
        }
      } catch {
        setError("Failed to load orders");
      } finally {
        setIsLoading(false);
      }
    }
    fetchOrders();
  }, [filters]);

  const handleFilterChange = (key: keyof OrderFilters, value: string | undefined) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const updateUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (filters.status) params.set("status", filters.status);
    if (filters.payment_status) params.set("payment_status", filters.payment_status);
    if (filters.page && filters.page > 1) params.set("page", filters.page.toString());
    router.push(`/orders?${params.toString()}`, { scroll: false });
  }, [filters, router]);

  useEffect(() => {
    updateUrl();
  }, [updateUrl]);

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "confirmed", label: "Confirmed" },
    { value: "processing", label: "Processing" },
    { value: "shipped", label: "Shipped" },
    { value: "delivered", label: "Delivered" },
    { value: "cancelled", label: "Cancelled" },
    { value: "refunded", label: "Refunded" },
  ];

  const paymentStatusOptions = [
    { value: "pending", label: "Pending" },
    { value: "paid", label: "Paid" },
    { value: "failed", label: "Failed" },
    { value: "refunded", label: "Refunded" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Orders</h1>
          <p className="mt-1 text-sm text-zinc-500">Track and manage all purchase orders.</p>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-zinc-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={filters.status || ""}
            onChange={(e) => handleFilterChange("status", e.target.value || undefined)}
            className="flex-1 h-10 px-4 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            <option value="">All Statuses</option>
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <select
            value={filters.payment_status || ""}
            onChange={(e) => handleFilterChange("payment_status", e.target.value || undefined)}
            className="flex-1 h-10 px-4 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            <option value="">All Payment Statuses</option>
            {paymentStatusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 text-sm">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-xl bg-white border border-zinc-200 p-4 animate-pulse space-y-2">
              <div className="flex items-center justify-between">
                <div className="h-4 w-32 bg-zinc-100 rounded" />
                <div className="h-4 w-24 bg-zinc-100 rounded" />
              </div>
              <div className="h-4 w-48 bg-zinc-100 rounded" />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-xl bg-white border border-zinc-200 p-12 text-center">
          <svg className="mx-auto h-12 w-12 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-zinc-900">No orders found</h3>
          <p className="mt-2 text-sm text-zinc-500">
            {filters.status || filters.payment_status ? "Try adjusting your filters." : "Orders will appear here when customers make purchases."}
          </p>
        </div>
      ) : (
        <>
          <div className="rounded-xl bg-white border border-zinc-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-zinc-50 border-b border-zinc-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Order</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Items</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Payment</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-50">
                    <td className="px-4 py-4">
                      <Link href={`/orders/${order.id}`} className="font-medium text-zinc-900 hover:text-amber-600">
                        {order.order_number}
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="text-sm text-zinc-900">{order.user_name || "Guest"}</p>
                        <p className="text-sm text-zinc-500">{order.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-zinc-600">{order.item_count}</td>
                    <td className="px-4 py-4 text-sm font-medium text-zinc-900">
                      {order.currency} {Number(order.total).toLocaleString()}
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(order.payment_status)}`}>
                        {order.payment_status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-zinc-500">{formatDate(order.created_at)}</td>
                    <td className="px-4 py-4 text-right">
                      <Link
                        href={`/orders/${order.id}`}
                        className="text-sm font-medium text-amber-600 hover:text-amber-700"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(pagination.next || pagination.previous) && (
            <div className="flex items-center justify-center gap-2 mt-4">
              <button
                onClick={() => handlePageChange((filters.page || 1) - 1)}
                disabled={!pagination.previous || isLoading}
                className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-sm text-zinc-600">
                Page {filters.page || 1} of {Math.ceil(pagination.count / (filters.page_size || 10))}
              </span>
              <button
                onClick={() => handlePageChange((filters.page || 1) + 1)}
                disabled={!pagination.next || isLoading}
                className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}