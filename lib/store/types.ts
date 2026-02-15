export interface Product {
  id: string
  slug?: string
  nameEn: string
  nameAr: string
  descriptionEn: string
  descriptionAr: string
  short_description?: string
  price: number
  originalPrice?: number
  sale_price?: number
  on_sale?: boolean
  image: string
  images: string[]
  category: string
  categoryEn: string
  categoryAr: string
  brand: string
  rating: number
  reviews: number
  stock: number
  stock_status?: string
  product_type?: string
  weight?: number
  dimensions?: { length: number | null; width: number | null; height: number | null }
  tags?: { id: number; name: string; slug: string }[]
  features: { en: string; ar: string }[]
  specifications: { labelEn: string; labelAr: string; value: string }[]
  isNew?: boolean
  isFeatured?: boolean
  discount?: number
}

export interface CartItemVariation {
  variationId: number
  sku?: string
  price: number
  attributes: { name: string; value: string; color_code?: string | null }[]
}

export interface CartItem {
  product: Product
  quantity: number
  variation?: CartItemVariation
}

export interface User {
  id: number
  name: string
  email: string
  phone: string | null
  email_verified: boolean
  phone_verified: boolean
  crm_client_id: number | null
  is_active: boolean
  addresses: Array<{
    id?: string
    label: string
    fullName: string
    phone: string
    address: string
    city: string
    emirate: string
    country: string
    type?: "home" | "office"
    isDefault?: boolean
  }> | null
  created_at: string
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  subtotal: number
  discount: number
  couponCode?: string
  shipping: number
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  statusEn: string
  statusAr: string
  shippingAddress: ShippingAddress
  paymentMethod: string
  createdAt: string
  updatedAt: string
}

export interface ShippingAddress {
  fullName: string
  phone: string
  address: string
  city: string
  emirate: string
  country: string
}

export interface Coupon {
  code: string
  discountType: "percentage" | "fixed"
  discountValue: number
  minOrderValue?: number
  maxDiscount?: number
  expiresAt?: string
  usageLimit?: number
  usedCount: number
}

export interface FilterState {
  categories: string[]
  brands: string[]
  priceRange: [number, number]
  rating: number | null
  inStock: boolean
  onSale: boolean
}

export type SortOption = "featured" | "newest" | "price-low" | "price-high" | "rating" | "name-asc" | "name-desc"
