export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parent: string | null;
  is_active: boolean;
  sort_order: number;
  children: Category[];
  product_count: number;
  created_at: string;
  updated_at: string;
}

export interface ProductImage {
  id: string;
  image: string;
  image_url: string | null;
  alt_text: string;
  sort_order: number;
  is_primary: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: string;
  compare_at_price: string | null;
  weight_grams: string | null;
  stock_quantity: number;
  low_stock_threshold: number;
  attributes: Record<string, string>;
  is_active: boolean;
  is_low_stock: boolean;
  is_out_of_stock: boolean;
  discount_percentage: number;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  short_description: string | null;
  description: string;
  category: string;
  category_name: string;
  metal_type: string;
  purity: string | null;
  base_price: string;
  compare_at_price: string | null;
  sku: string;
  weight_grams: string | null;
  is_active: boolean;
  is_featured: boolean;
  tags: string[];
  primary_image: ProductImage | null;
  images: ProductImage[];
  variants: ProductVariant[];
  discount_percentage: number;
  is_in_stock: boolean;
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  product: string;
  variant: string;
  product_name: string;
  variant_name: string;
  sku: string;
  quantity: number;
  unit_price: string;
  total_price: string;
  metal_type: string;
  purity: string | null;
  weight_grams: string | null;
}

export interface OrderUser {
  id: string;
  email: string;
  full_name: string;
  phone_number: string;
}

export interface Order {
  id: string;
  order_number: string;
  user: string | null;
  user_name: string | null;
  email: string;
  phone: string;
  status: string;
  payment_status: string;
  subtotal: string;
  tax_amount: string;
  shipping_amount: string;
  discount_amount: string;
  total: string;
  currency: string;
  shipping_address: Record<string, string>;
  billing_address: Record<string, string>;
  notes: string | null;
  tracking_number: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  items: OrderItem[];
  item_count: number;
  created_at: string;
  updated_at: string;
}

export interface ProductVariantWithProduct extends ProductVariant {
  product: Product;
}

export interface CartItem {
  id: string;
  variant: ProductVariantWithProduct;
  variant_id: string;
  quantity: number;
  total_price: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
  total_items: number;
  subtotal: string;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  total_products: number;
  total_orders: number;
  total_revenue: string;
  pending_orders: number;
  low_stock_products: number;
  out_of_stock_products: number;
  recent_orders: Order[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: Record<string, string[]>;
  status?: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ProductFilters {
  category?: string;
  featured?: boolean;
  metal_type?: string;
  search?: string;
  page?: number;
  page_size?: number;
}

export interface OrderFilters {
  status?: string;
  payment_status?: string;
  page?: number;
  page_size?: number;
}