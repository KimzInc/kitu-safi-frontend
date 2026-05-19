// ── Auth ──────────────────────────────────────────────────────────────────────
export interface UserProfile {
  firstName: string;
  lastName: string;
  avatarUrl?: string;
}

export interface User {
  id: string;
  phoneNumber: string;
  email?: string;
  isPhoneVerified: boolean;
  isActive: boolean;
  profile?: UserProfile;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}

// ── Category ──────────────────────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string | null;
  childrenIds: string[];
  imageUrl?: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
}

// ── Product ───────────────────────────────────────────────────────────────────
export interface ProductImage {
  id: string;
  imageUrl: string;
  altText?: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  attributeJson: Record<string, string>;
  priceAdjustment: string;
  effectivePrice: number;
  stockQuantity: number;
  isActive: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  sku: string;
  basePrice: string;
  discountPrice?: string | null;
  effectivePrice: number;
  currency: string;
  taxClassName?: string;
  isActive: boolean;
  isDigital: boolean;
  stockQuantity: number;
  lowStockThreshold: number;
  weightKg?: string;
  primaryImage?: { imageUrl: string; altText?: string } | null;
  images: ProductImage[];
  variants: ProductVariant[];
  categories: { category__id: string; category__name: string; category__slug: string }[];
  averageRating?: number | null;
  reviewCount?: number;
  createdAt: string;
  updatedAt?: string;
}

// ── Cart ──────────────────────────────────────────────────────────────────────
export interface CartItem {
  id: string;
  product: string;
  variant?: string | null;
  productName: string;
  variantName?: string | null;
  sku: string;
  quantity: number;
  unitPriceAtTime: string;
  imageUrl?: string;
  isDigital?: boolean;
}

export interface Cart {
  id: string;
  items: CartItem[];
  itemCount: number;
  total: string;
  priceChanges?: string[];
}

// ── Order ─────────────────────────────────────────────────────────────────────
export interface OrderItem {
  id: string;
  product: string;
  variant?: string | null;
  productName: string;
  variantName?: string | null;
  sku: string;
  quantity: number;
  unitPrice: string;
  totalPrice: string;
  taxRate: string;
  taxAmount: string;
  taxClassName: string;
}

export interface OrderStatusHistory {
  id: string;
  fromStatus?: string | null;
  toStatus: string;
  changedBy?: string | null;
  changedByName: string;
  notes?: string | null;
  createdAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: string;
  subtotal: string;
  shippingCost: string;
  taxAmount: string;
  discountAmount: string;
  totalAmount: string;
  currency: string;
  shippingMethodName: string;
  shippingRecipientName: string;
  shippingPhone: string;
  shippingAddress: string;
  shippingCity: string;
  shippingCounty: string;
  couponCode?: string | null;
  paidAt?: string | null;
  shippedAt?: string | null;
  deliveredAt?: string | null;
  cancelledAt?: string | null;
  cancellationReason?: string | null;
  notes?: string | null;
  items: OrderItem[];
  statusHistory: OrderStatusHistory[];
  createdAt: string;
  updatedAt?: string;
}

// ── Pagination ────────────────────────────────────────────────────────────────
export interface PaginatedResponse<T> {
  count: number;
  next?: string | null;
  previous?: string | null;
  results: T[];
}
