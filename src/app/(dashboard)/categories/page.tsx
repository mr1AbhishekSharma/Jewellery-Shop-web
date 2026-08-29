"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { dashboardApi } from "@/lib/dashboard";
import { Category } from "@/types/dashboard";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await dashboardApi.categories.list({ is_active: true });
        if (response.success && response.data) {
          setCategories(response.data);
        } else {
          setError(response.message || "Failed to fetch categories");
        }
      } catch {
        setError("Failed to load categories");
      } finally {
        setIsLoading(false);
      }
    }
    fetchCategories();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Categories</h1>
          <p className="mt-1 text-sm text-zinc-500">Manage product categories and collections.</p>
        </div>
        <Link
          href="/categories/new"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Category
        </Link>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 text-sm">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-xl bg-white border border-zinc-200 p-4 animate-pulse space-y-3">
              <div className="h-24 w-full bg-zinc-100 rounded-lg" />
              <div className="h-4 w-3/4 bg-zinc-100 rounded" />
              <div className="h-4 w-1/2 bg-zinc-100 rounded" />
            </div>
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div className="rounded-xl bg-white border border-zinc-200 p-12 text-center">
          <svg className="mx-auto h-12 w-12 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-zinc-900">No categories yet</h3>
          <p className="mt-2 text-sm text-zinc-500">Create your first category to organize products.</p>
          <Link
            href="/categories/new"
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Category
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="group">
              <div className="rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 transition-colors p-4">
                <div className="aspect-square bg-zinc-50 rounded-lg relative overflow-hidden mb-4">
                  {category.image ? (
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-300">
                      <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                    </div>
                  )}
                  {!category.is_active && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded">Inactive</span>
                    </div>
                  )}
                </div>
                <h3 className="font-medium text-zinc-900 line-clamp-1 group-hover:text-amber-600 transition-colors">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="mt-1 text-sm text-zinc-500 line-clamp-2">{category.description}</p>
                )}
                <div className="mt-3 flex items-center justify-between text-sm text-zinc-500">
                  <span>{category.product_count} product{category.product_count !== 1 ? "s" : ""}</span>
                  {category.children.length > 0 && (
                    <span className="text-xs text-amber-600">{category.children.length} subcategories</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}