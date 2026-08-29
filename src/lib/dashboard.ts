import { apiFetch } from "@/lib/api";
import type {
  Category,
  Product,
  ProductVariant,
  ProductImage,
  Order,
  Cart,
  DashboardStats,
  ProductFilters,
  OrderFilters,
  ApiResponse,
  PaginatedResponse,
} from "@/types/dashboard";

const BASE = "/api/dashboard";

function buildQuery(params: Record<string, string | number | boolean | undefined>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, String(value));
    }
  });
  return searchParams.toString();
}

export const dashboardApi = {
  stats: {
    get: (): Promise<ApiResponse<DashboardStats>> =>
      apiFetch(`${BASE}/stats/`),
  },

  categories: {
    list: (params?: { parent?: string; is_active?: boolean }): Promise<ApiResponse<Category[]>> =>
      apiFetch(`${BASE}/categories/?${buildQuery(params || {})}`),
    get: (slug: string): Promise<ApiResponse<Category>> =>
      apiFetch(`${BASE}/categories/${slug}/`),
    getProducts: (slug: string): Promise<ApiResponse<Product[]>> =>
      apiFetch(`${BASE}/categories/${slug}/products/`),
  },

  products: {
    list: (filters?: ProductFilters): Promise<ApiResponse<PaginatedResponse<Product>>> => {
      const query = buildQuery({
        category: filters?.category,
        featured: filters?.featured,
        metal_type: filters?.metal_type,
        search: filters?.search,
        page: filters?.page,
        page_size: filters?.page_size,
      });
      return apiFetch(`${BASE}/products/?${query}`);
    },
    get: (slug: string): Promise<ApiResponse<Product>> =>
      apiFetch(`${BASE}/products/${slug}/`),
    create: (data: FormData): Promise<ApiResponse<Product>> =>
      apiFetch(`${BASE}/products/`, {
        method: "POST",
        body: data,
      }),
    update: (slug: string, data: FormData): Promise<ApiResponse<Product>> =>
      apiFetch(`${BASE}/products/${slug}/`, {
        method: "PATCH",
        body: data,
      }),
    delete: (slug: string): Promise<ApiResponse<void>> =>
      apiFetch(`${BASE}/products/${slug}/`, { method: "DELETE" }),
    uploadImage: (slug: string, file: File): Promise<ApiResponse<ProductImage>> => {
      const formData = new FormData();
      formData.append("image", file);
      return apiFetch(`${BASE}/products/${slug}/upload_image/`, {
        method: "POST",
        body: formData,
      });
    },
  },

  variants: {
    list: (params?: { product?: string }): Promise<ApiResponse<PaginatedResponse<ProductVariant>>> =>
      apiFetch(`${BASE}/variants/?${buildQuery(params || {})}`),
    get: (id: string): Promise<ApiResponse<ProductVariant>> =>
      apiFetch(`${BASE}/variants/${id}/`),
    create: (data: Partial<ProductVariant>): Promise<ApiResponse<ProductVariant>> =>
      apiFetch(`${BASE}/variants/`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<ProductVariant>): Promise<ApiResponse<ProductVariant>> =>
      apiFetch(`${BASE}/variants/${id}/`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    delete: (id: string): Promise<ApiResponse<void>> =>
      apiFetch(`${BASE}/variants/${id}/`, { method: "DELETE" }),
  },

  orders: {
    list: (filters?: OrderFilters): Promise<ApiResponse<PaginatedResponse<Order>>> => {
      const query = buildQuery({
        status: filters?.status,
        payment_status: filters?.payment_status,
        page: filters?.page,
        page_size: filters?.page_size,
      });
      return apiFetch(`${BASE}/orders/?${query}`);
    },
    get: (id: string): Promise<ApiResponse<Order>> =>
      apiFetch(`${BASE}/orders/${id}/`),
    updateStatus: (id: string, data: { status?: string; payment_status?: string; tracking_number?: string; notes?: string }): Promise<ApiResponse<Order>> =>
      apiFetch(`${BASE}/orders/${id}/`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    cancel: (id: string): Promise<ApiResponse<Order>> =>
      apiFetch(`${BASE}/orders/${id}/cancel/`, { method: "POST" }),
  },

  cart: {
    get: (): Promise<ApiResponse<Cart>> =>
      apiFetch(`${BASE}/cart/`),
    addItem: (variantId: string, quantity: number): Promise<ApiResponse<Cart>> =>
      apiFetch(`${BASE}/cart/add_item/`, {
        method: "POST",
        body: JSON.stringify({ variant_id: variantId, quantity }),
      }),
    updateItem: (variantId: string, quantity: number): Promise<ApiResponse<Cart>> =>
      apiFetch(`${BASE}/cart/update_item/`, {
        method: "POST",
        body: JSON.stringify({ variant_id: variantId, quantity }),
      }),
    clear: (): Promise<ApiResponse<void>> =>
      apiFetch(`${BASE}/cart/clear/`, { method: "DELETE" }),
  },
};