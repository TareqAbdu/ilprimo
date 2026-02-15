/**
 * API Client for IL Primo Admin Backend (Laravel)
 * This module handles all communication between the Next.js frontend
 * and the Laravel admin panel / CRM bridge.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
}

async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`
    const token = typeof window !== 'undefined' ? localStorage.getItem('ilprimo_token') : null
    
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    }
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    
    const response = await fetch(url, {
      headers: {
        ...headers,
        ...(options?.headers as Record<string, string>),
      },
      ...options,
    })

    // Handle 401 - token expired: clear storage and notify context
    if (response.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('ilprimo_token')
        localStorage.removeItem('ilprimo_user')
        // Dispatch custom event so StoreProvider can clear React state
        window.dispatchEvent(new Event('auth:logout'))
      }
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.warn(`API fetch failed for ${endpoint}:`, error)
    return { success: false, message: 'Failed to connect to API' }
  }
}

// ─── Auth APIs ──────────────────────────────────────────

export interface AuthResponse {
  user: {
    id: number
    name: string
    email: string
    phone: string | null
    email_verified: boolean
    phone_verified: boolean
    crm_client_id: number | null
    is_active: boolean
    addresses: any[] | null
    created_at: string
  }
  token: string
}

export async function apiRegister(data: {
  name: string
  email: string
  phone?: string
  password: string
  password_confirmation: string
}): Promise<ApiResponse<AuthResponse>> {
  return apiFetch<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function apiLogin(data: {
  email?: string
  phone?: string
  password: string
}): Promise<ApiResponse<AuthResponse>> {
  return apiFetch<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function apiLogout(): Promise<ApiResponse<void>> {
  return apiFetch<void>('/auth/logout', { method: 'POST' })
}

export async function apiGetUser(): Promise<ApiResponse<{ id: number; name: string; email: string; phone: string | null; email_verified: boolean; phone_verified: boolean; crm_client_id: number | null; is_active: boolean; addresses: any[] | null; created_at: string }>> {
  return apiFetch('/auth/user')
}

export async function apiUpdateProfile(data: {
  name?: string
  phone?: string
  addresses?: any[]
}): Promise<ApiResponse<AuthResponse['user']>> {
  return apiFetch('/auth/user', {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function apiSendOtp(type: 'email' | 'phone'): Promise<ApiResponse<{ expires_in: number; debug_code?: string }>> {
  return apiFetch('/auth/send-otp', {
    method: 'POST',
    body: JSON.stringify({ type }),
  })
}

export async function apiVerifyEmail(code: string): Promise<ApiResponse<AuthResponse['user']>> {
  return apiFetch('/auth/verify-email', {
    method: 'POST',
    body: JSON.stringify({ code }),
  })
}

export async function apiVerifyPhone(code: string): Promise<ApiResponse<AuthResponse['user']>> {
  return apiFetch('/auth/verify-phone', {
    method: 'POST',
    body: JSON.stringify({ code }),
  })
}

export async function apiForgotPassword(email: string): Promise<ApiResponse<{ debug_code?: string }>> {
  return apiFetch('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  })
}

export async function apiResetPassword(data: {
  email: string
  code: string
  password: string
  password_confirmation: string
}): Promise<ApiResponse<void>> {
  return apiFetch('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

// ─── Content APIs ──────────────────────────────────────

export interface ApiSlider {
  id: number
  title: string
  description: string | null
  button_text: string | null
  button_url: string | null
  image: string | null
}

export async function fetchSliders(lang: string = 'en'): Promise<ApiSlider[]> {
  const res = await apiFetch<ApiSlider[]>(`/sliders?lang=${lang}`)
  return res.success && res.data ? res.data : []
}

export interface ApiService {
  id: number
  title: string
  description: string | null
  icon: string | null
  slug: string
  image: string | null
}

export interface ApiServiceDetail extends ApiService {
  content: string | null
  features: string[] | null
}

export async function fetchServices(lang: string = 'en'): Promise<ApiService[]> {
  const res = await apiFetch<ApiService[]>(`/services?lang=${lang}`)
  return res.success && res.data ? res.data : []
}

export async function fetchService(slug: string, lang: string = 'en'): Promise<ApiServiceDetail | null> {
  const res = await apiFetch<ApiServiceDetail>(`/services/${slug}?lang=${lang}`)
  return res.success && res.data ? res.data : null
}

export interface ApiSolution {
  id: number
  title: string
  description: string | null
  icon: string | null
  slug: string
  image: string | null
}

export interface ApiSolutionDetail extends ApiSolution {
  content: string | null
  features: string[] | null
  benefits: string[] | null
}

export async function fetchSolutions(lang: string = 'en'): Promise<ApiSolution[]> {
  const res = await apiFetch<ApiSolution[]>(`/solutions?lang=${lang}`)
  return res.success && res.data ? res.data : []
}

export async function fetchSolution(slug: string, lang: string = 'en'): Promise<ApiSolutionDetail | null> {
  const res = await apiFetch<ApiSolutionDetail>(`/solutions/${slug}?lang=${lang}`)
  return res.success && res.data ? res.data : null
}

export async function fetchPage(slug: string, lang: string = 'en') {
  const res = await apiFetch(`/pages/${slug}?lang=${lang}`)
  return res.success && res.data ? res.data : null
}

export interface ApiSettings {
  site_name_en: string
  site_name_ar: string
  contact_email: string
  contact_phone: string
  address: string
  facebook_url: string
  twitter_url: string
  instagram_url: string
  whatsapp_number: string
  site_logo: string
  favicon: string
}

export async function fetchSettings(): Promise<ApiSettings | null> {
  const res = await apiFetch<ApiSettings>('/settings')
  return res.success && res.data ? res.data : null
}

export interface ApiPageSetting {
  title: string | null
  subtitle: string | null
  bg_color: string | null
  bg_image: string | null
  bg_gradient: string | null
  meta: Record<string, any> | null
}

export async function fetchPageSettings(pageKey: string, lang: string = 'en'): Promise<ApiPageSetting | null> {
  const res = await apiFetch<ApiPageSetting>(`/page-settings/${pageKey}?lang=${lang}`)
  return res.success && res.data ? res.data : null
}

// ─── Store / Product APIs ──────────────────────────────

export interface ApiProductAttributeValue {
  id: number
  value: string
  color_code: string | null
}

export interface ApiProductAttribute {
  id: number
  name: string
  slug: string
  type: 'select' | 'color' | 'text'
  values: ApiProductAttributeValue[]
}

export interface ApiProductVariation {
  id: number
  sku: string | null
  price: number | null
  original_price: number | null
  stock: number
  in_stock: boolean
  images: string[]
  attributes: {
    attribute_id: number
    attribute_name: string
    attribute_slug: string
    value_id: number
    value: string
    color_code: string | null
  }[]
}

export interface ApiProduct {
  id: number
  name: string
  description: string | null
  slug: string
  price: number
  original_price: number | null
  discount_percentage: number | null
  sku: string | null
  stock: number
  in_stock: boolean
  category: { id: number; name: string; slug: string } | null
  brand: { id: number; name: string; slug: string } | null
  images: string[]
  is_featured: boolean
  is_new: boolean
  rating: number
  reviews_count: number
  features?: string[]
  specifications?: Record<string, string>[] | null
  related_products?: ApiProduct[]
  attributes?: ApiProductAttribute[]
  variations?: ApiProductVariation[]
  has_variations?: boolean
}

export interface ApiCategory {
  id: number
  name: string
  description: string | null
  slug: string
  image: string | null
  products_count: number
}

export interface ApiBrand {
  id: number
  name: string
  slug: string
  logo: string | null
  products_count: number
}

export async function fetchProducts(params?: {
  lang?: string
  category?: string
  brand?: string
  search?: string
  featured?: boolean
  new_arrivals?: boolean
  sort?: string
  per_page?: number
  page?: number
}): Promise<{ data: ApiProduct[]; meta?: any }> {
  const searchParams = new URLSearchParams()
  if (params?.lang) searchParams.set('lang', params.lang)
  if (params?.category) searchParams.set('category', params.category)
  if (params?.brand) searchParams.set('brand', params.brand)
  if (params?.search) searchParams.set('search', params.search)
  if (params?.featured) searchParams.set('featured', '1')
  if (params?.new_arrivals) searchParams.set('new', '1')
  if (params?.sort) searchParams.set('sort', params.sort)
  if (params?.per_page) searchParams.set('per_page', String(params.per_page))
  if (params?.page) searchParams.set('page', String(params.page))

  const res = await apiFetch<any>(`/products?${searchParams.toString()}`)
  if (res.success && res.data) {
    return { data: res.data.data || res.data, meta: res.data.meta }
  }
  return { data: [] }
}

export async function fetchProduct(slug: string, lang: string = 'en'): Promise<ApiProduct | null> {
  const res = await apiFetch<ApiProduct>(`/products/${slug}?lang=${lang}`)
  return res.success && res.data ? res.data : null
}

export async function fetchCategories(lang: string = 'en'): Promise<ApiCategory[]> {
  const res = await apiFetch<ApiCategory[]>(`/categories?lang=${lang}`)
  return res.success && res.data ? res.data : []
}

export async function fetchBrands(): Promise<ApiBrand[]> {
  const res = await apiFetch<ApiBrand[]>('/brands')
  return res.success && res.data ? res.data : []
}

export async function validateCouponApi(code: string) {
  const res = await apiFetch('/coupons/validate', {
    method: 'POST',
    body: JSON.stringify({ code }),
  })
  return res
}

// ─── Order APIs ────────────────────────────────────────

export interface OrderPayload {
  customer_name: string
  customer_email: string
  customer_phone?: string
  shipping_address: string
  billing_address?: string
  payment_method: string
  coupon_code?: string
  notes?: string
  items: { product_id: number; quantity: number; variation_id?: number | null }[]
}

export async function createOrder(payload: OrderPayload) {
  return apiFetch('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function fetchOrder(orderNumber: string) {
  return apiFetch(`/orders/${orderNumber}`)
}

export async function fetchCustomerOrders(email: string) {
  return apiFetch('/orders/customer', {
    method: 'POST',
    body: JSON.stringify({ email }),
  })
}

export async function fetchMyOrders() {
  return apiFetch<{ success: boolean; data: any[] }>('/my-orders')
}

export async function cancelOrder(orderNumber: string, reason?: string) {
  return apiFetch<{ success: boolean; message: string }>(`/orders/${orderNumber}/cancel`, {
    method: 'POST',
    body: JSON.stringify({ reason: reason || 'Cancelled by customer' }),
  })
}

export async function fetchOrderInvoice(orderNumber: string) {
  return apiFetch<{ success: boolean; data: any }>(`/orders/${orderNumber}/invoice`)
}

// ─── Ticket APIs ───────────────────────────────────────

export async function fetchTicketTypes() {
  return apiFetch<any>('/ticket-types')
}

export interface CreateTicketPayload {
  subject: string
  ticket_type_id: number
  priority?: string
  message: string
  order_number?: string
}

export async function createTicket(payload: CreateTicketPayload) {
  return apiFetch<{ success: boolean; message: string; data?: { ticket_id: number } }>('/tickets', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function fetchMyTickets() {
  return apiFetch<{ success: boolean; data: any[] }>('/my-tickets')
}

// ─── Contact API ───────────────────────────────────────

export interface ContactPayload {
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
}

export async function submitContact(payload: ContactPayload) {
  return apiFetch('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

// ─── SERVICE REQUEST APIs ──────────────────────────

export interface ServiceFormField {
  key: string
  label: string
  type: 'text' | 'textarea' | 'select' | 'number' | 'date' | 'file' | 'checkbox' | 'radio' | 'location'
  options: string[] | null
  placeholder: string | null
  required: boolean
}

export interface ServiceForm {
  id: number
  name: string
  slug: string
  service_type: string
  description: string
  fields: ServiceFormField[]
}

export interface ServiceRequestData {
  request_number: string
  service_type: string | null
  form_name: string
  customer: {
    name: string
    email: string
    phone: string | null
    address: string | null
  }
  form_data: Record<string, any>
  status: string
  priority: string
  estimated_amount: number | null
  scheduled_date: string | null
  order: {
    order_number: string
    total: number
    items: Array<{ name: string; quantity: number; price: number; total: number }>
  } | null
  messages: Array<{
    id: number
    sender_type: 'customer' | 'staff'
    sender_name: string
    message: string
    created_at: string
  }>
  crm: any | null
  created_at: string
  updated_at: string
}

export async function fetchServiceForms(params?: { category_id?: number; product_id?: number; order_id?: number; lang?: string }): Promise<ServiceForm[]> {
  const searchParams = new URLSearchParams()
  if (params?.category_id) searchParams.set('category_id', String(params.category_id))
  if (params?.product_id) searchParams.set('product_id', String(params.product_id))
  if (params?.order_id) searchParams.set('order_id', String(params.order_id))
  if (params?.lang) searchParams.set('lang', params.lang)
  
  const result = await apiFetch<ServiceForm[]>(`/service-forms?${searchParams.toString()}`)
  return result.success ? (result.data || []) : []
}

export async function fetchServiceFormBySlug(slug: string, lang: string = 'en'): Promise<ServiceForm | null> {
  const result = await apiFetch<ServiceForm>(`/service-forms/${slug}?lang=${lang}`)
  return result.success ? (result.data || null) : null
}

export async function createServiceRequest(payload: {
  service_form_id: number
  customer_name: string
  customer_email: string
  customer_phone?: string
  customer_address?: string
  form_data: Record<string, any>
  order_id?: number
  priority?: string
}): Promise<{ success: boolean; data?: { request_number: string; status: string; crm_synced: boolean }; message?: string }> {
  const result = await apiFetch<{ request_number: string; status: string; crm_synced: boolean }>('/service-requests', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  return result
}

export async function fetchServiceRequest(number: string, email: string): Promise<ServiceRequestData | null> {
  const result = await apiFetch<ServiceRequestData>(`/service-requests/${number}?email=${encodeURIComponent(email)}`)
  return result.success ? (result.data || null) : null
}

export async function addServiceRequestMessage(number: string, data: { email: string; message: string; sender_name: string }): Promise<boolean> {
  const result = await apiFetch(`/service-requests/${number}/messages`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
  return result.success
}

export async function fetchMyServiceRequests(email: string): Promise<any[]> {
  const result = await apiFetch<any[]>(`/my-service-requests?email=${encodeURIComponent(email)}`)
  return result.success ? (result.data || []) : []
}

export async function fetchClientPortalOverview(email: string): Promise<any> {
  const result = await apiFetch<any>(`/client-portal/overview?email=${encodeURIComponent(email)}`)
  return result.success ? result.data : null
}

export async function fetchClientPortalAutoLogin(email: string): Promise<string | null> {
  const result = await apiFetch<{ auto_login_url?: string }>(`/client-portal/auto-login?email=${encodeURIComponent(email)}`)
  return result.success && result.data?.auto_login_url ? result.data.auto_login_url : null
}
