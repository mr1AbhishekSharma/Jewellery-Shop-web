"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { dashboardApi } from "@/lib/dashboard";
import { Product, ProductFilters } from "@/types/dashboard";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ count: 0, next: null as string | null, previous: null as string | null });
  const [filters, setFilters] = useState<ProductFilters>({
    category: searchParams.get("category") || undefined,
    search: searchParams.get("search") || undefined,
    featured: searchParams.get("featured") === "true" || undefined,
    page: Number(searchParams.get("page")) || 1,
    page_size: 12,
  });

  useEffect(() => {
    async function fetchProducts() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await dashboardApi.products.list(filters);
        if (response.success && response.data) {
          setProducts(response.data.results);
          setPagination({
            count: response.data.count,
            next: response.data.next,
            previous: response.data.previous,
          });
        } else {
          setError(response.message || "Failed to fetch products");
        }
      } catch {
        setError("Failed to load products");
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, [filters]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const search = formData.get("search") as string;
    setFilters((prev) => ({ ...prev, search: search || undefined, page: 1 }));
  };

  const handleCategoryChange = (category: string | undefined) => {
    setFilters((prev) => ({ ...prev, category, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const updateUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (filters.category) params.set("category", filters.category);
    if (filters.search) params.set("search", filters.search);
    if (filters.featured) params.set("featured", "true");
    if (filters.page && filters.page > 1) params.set("page", filters.page.toString());
    router.push(`/products?${params.toString()}`, { scroll: false });
  }, [filters, router]);

  useEffect(() => {
    updateUrl();
  }, [updateUrl]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Products</h1>
          <p className="mt-1 text-sm text-zinc-500">Manage your product catalog and inventory.</p>
        </div>
        <Link
          href="/products/new"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Product
        </Link>
      </div>

      <div className="rounded-xl bg-white border border-zinc-200 p-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              name="search"
              defaultValue={filters.search}
              placeholder="Search products by name, SKU, description..."
              className="h-10 w-full pl-10 pr-4 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>
          <select
            value={filters.category || ""}
            onChange={(e) => handleCategoryChange(e.target.value || undefined)}
            className="h-10 px-4 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            <option value="">All Categories</option>
            {/* Categories would be fetched separately */}
          </select>
        </form>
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
              <div className="h-32 w-full bg-zinc-100 rounded-lg" />
              <div className="h-4 w-3/4 bg-zinc-100 rounded" />
              <div className="h-4 w-1/2 bg-zinc-100 rounded" />
              <div className="h-5 w-1/4 bg-zinc-100 rounded" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl bg-white border border-zinc-200 p-12 text-center">
          <svg className="mx-auto h-12 w-12 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-zinc-900">No products found</h3>
          <p className="mt-2 text-sm text-zinc-500">
            {filters.search || filters.category ? "Try adjusting your filters." : "Get started by adding your first product."}
          </p>
          {!filters.search && !filters.category && (
            <Link
              href="/products/new"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Product
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`} className="group">
                <div className="rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 transition-colors overflow-hidden">
                  <div className="aspect-square bg-zinc-50 relative overflow-hidden">
                    {product.primary_image?.image_url ? (
                      <Image
                        src={product.primary_image.image_url}
                        alt={product.primary_image.alt_text || product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-200"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-zinc-300">
                        <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      </div>
                    )}
                    {!product.is_active && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded">Inactive</span>
                      </div>
                    )}
                    {product.is_featured && (
                      <span className="absolute top-2 left-2 px-2 py-1 text-xs font-medium text-white bg-amber-600 rounded">Featured</span>
                    )}
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-medium text-zinc-900 line-clamp-1 group-hover:text-amber-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-zinc-500 line-clamp-1">{product.short_description || "No description"}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-zinc-900">
                        {product.currency || "₹"} {Number(product.base_price).toLocaleString()}
                      </span>
                      <span className="text-xs text-zinc-500">Stock: {product.is_in_stock ? "In Stock" : "Out of Stock"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span>{product.category_name}</span>
                      <span>•</span>
                      <span>{product.metal_type}</span>
                      {product.purity && <><span>•</span><span>{product.purity}</span></>}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {(pagination.next || pagination.previous) && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => handlePageChange((filters.page || 1) - 1)}
                disabled={!pagination.previous || isLoading}
                className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-sm text-zinc-600">
                Page {filters.page || 1} of {Math.ceil(pagination.count / (filters.page_size || 12))}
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