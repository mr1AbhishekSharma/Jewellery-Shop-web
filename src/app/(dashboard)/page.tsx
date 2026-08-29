"use client";

import { useEffect, useState } from "react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { dashboardApi } from "@/lib/dashboard";
import { DashboardStats } from "@/types/dashboard";

interface UserStats {
  total_orders: number;
  pending_orders: number;
  completed_orders: number;
  total_spent: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        // First try to get admin stats
        const adminResponse = await dashboardApi.stats.get();
        
        if (adminResponse.success && adminResponse.data) {
          setStats(adminResponse.data);
          setIsAdmin(true);
        } else if (adminResponse.status === 403 || adminResponse.message?.includes("Forbidden")) {
          // Not admin - fetch user-specific stats
          setIsAdmin(false);
          await fetchUserStats();
        } else {
          setError(adminResponse.message || "Failed to fetch dashboard stats");
        }
      } catch {
        // On error, try to fetch user stats as fallback
        try {
          await fetchUserStats();
        } catch {
          setError("Failed to load dashboard");
        }
      } finally {
        setIsLoading(false);
      }
    }

    async function fetchUserStats() {
      try {
        // Get user's orders to calculate stats
        const ordersResponse = await dashboardApi.orders.list({ page_size: 100 });
        if (ordersResponse.success && ordersResponse.data) {
          const orders = ordersResponse.data.results;
          const totalOrders = orders.length;
          const pendingOrders = orders.filter(o => o.status === "pending").length;
          const completedOrders = orders.filter(o => o.status === "delivered").length;
          const totalSpent = orders
            .filter(o => o.payment_status === "paid")
            .reduce((sum, o) => sum + Number(o.total), 0)
            .toFixed(2);

          setUserStats({
            total_orders: totalOrders,
            pending_orders: pendingOrders,
            completed_orders: completedOrders,
            total_spent: totalSpent,
          });

          // Also fetch recent orders for activity
          const recentOrders = orders.slice(0, 5);
          setStats({
            total_products: 0,
            total_orders: totalOrders,
            total_revenue: "0",
            pending_orders: pendingOrders,
            low_stock_products: 0,
            out_of_stock_products: 0,
            recent_orders: recentOrders,
          });
        }
      } catch {
        // Silent fail - will show empty state
      }
    }

    fetchDashboardData();
  }, []);

  const metrics = isAdmin && stats
    ? [
        {
          label: "Total Products",
          value: stats.total_products.toString(),
          icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          ),
          href: "/products",
        },
        {
          label: "Pending Orders",
          value: stats.pending_orders.toString(),
          icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          ),
          href: "/orders",
        },
        {
          label: "Low Stock Items",
          value: stats.low_stock_products.toString(),
          icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          ),
          href: "/products?low_stock=true",
        },
        {
          label: "Revenue (MTD)",
          value: `₹${Number(stats.total_revenue).toLocaleString("en-IN")}`,
          icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          href: "/analytics",
        },
      ]
    : userStats
    ? [
        {
          label: "My Orders",
          value: userStats.total_orders.toString(),
          icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          ),
          href: "/orders",
        },
        {
          label: "Pending Orders",
          value: userStats.pending_orders.toString(),
          icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          ),
          href: "/orders?status=pending",
        },
        {
          label: "Completed Orders",
          value: userStats.completed_orders.toString(),
          icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          href: "/orders?status=delivered",
        },
        {
          label: "Total Spent",
          value: `₹${Number(userStats.total_spent).toLocaleString("en-IN")}`,
          icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          href: "/orders",
        },
      ]
    : [
        { label: "My Orders", value: "—", icon: <div className="h-6 w-6 animate-pulse bg-zinc-200 rounded" /> },
        { label: "Pending Orders", value: "—", icon: <div className="h-6 w-6 animate-pulse bg-zinc-200 rounded" /> },
        { label: "Completed Orders", value: "—", icon: <div className="h-6 w-6 animate-pulse bg-zinc-200 rounded" /> },
        { label: "Total Spent", value: "—", icon: <div className="h-6 w-6 animate-pulse bg-zinc-200 rounded" /> },
      ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Dashboard</h1>
          <p className="mt-1 text-sm text-zinc-500">Loading your dashboard...</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <MetricCard key={i} {...metric} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto h-12 w-12 text-red-500">
          <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="mt-4 text-lg font-medium text-zinc-900">Failed to load dashboard</h2>
        <p className="mt-2 text-sm text-zinc-500">{error}</p>
      </div>
    );
  }

  const recentOrders = stats?.recent_orders || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Dashboard</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {isAdmin ? "Welcome back! Here&apos;s an overview of your business." : "Welcome back! Here&apos;s your order summary."}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <QuickActions />
        <RecentActivity orders={recentOrders} />
      </div>
    </div>
  );
}