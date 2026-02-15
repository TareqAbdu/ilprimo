"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"
import type { CartItem, User, Order, ShippingAddress, Coupon } from "./types"
import { validateCoupon, calculateDiscount } from "./products"
import { 
  createOrder, validateCouponApi, type OrderPayload,
  apiRegister, apiLogin, apiLogout, apiGetUser, apiSendOtp, 
  apiVerifyEmail, apiVerifyPhone, apiUpdateProfile 
} from "@/lib/api"

interface StoreContextType {
  // Cart
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number
  
  // Coupon
  appliedCoupon: Coupon | null
  applyCoupon: (code: string) => Promise<{ success: boolean; message: string }> | { success: boolean; message: string }
  removeCoupon: () => void
  discount: number
  
  // User
  user: User | null
  isAuthenticated: boolean
  authLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>
  loginWithPhone: (phone: string, password: string) => Promise<{ success: boolean; message: string }>
  register: (data: RegisterData) => Promise<{ success: boolean; message: string }>
  logout: () => void
  sendEmailOTP: (email: string) => Promise<{ success: boolean; message: string }>
  verifyEmailOTP: (email: string, otp: string) => Promise<{ success: boolean; message: string }>
  sendPhoneOTP: (phone: string) => Promise<{ success: boolean; message: string }>
  verifyPhoneOTP: (phone: string, otp: string) => Promise<{ success: boolean; message: string }>
  updateProfile: (data: { name?: string; phone?: string; addresses?: any[] }) => Promise<{ success: boolean; message: string }>
  
  // Orders
  orders: Order[]
  placeOrder: (shippingAddress: ShippingAddress, paymentMethod: string) => Promise<{ success: boolean; orderId?: string; message: string }>
}

interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [orders, setOrders] = useState<Order[]>([])
  
  // Load from localStorage on mount + validate token
  useEffect(() => {
    const savedCart = localStorage.getItem("ilprimo_cart")
    const savedUser = localStorage.getItem("ilprimo_user")
    const savedOrders = localStorage.getItem("ilprimo_orders")
    const token = localStorage.getItem("ilprimo_token")
    
    if (savedCart) setCart(JSON.parse(savedCart))
    if (savedOrders) setOrders(JSON.parse(savedOrders))
    
    // Validate token by fetching user from API
    if (token && savedUser) {
      setUser(JSON.parse(savedUser))
      // Refresh user data from API in background
      apiGetUser().then(result => {
        if (result.success && result.data) {
          const userData: User = {
            id: result.data.id,
            name: result.data.name,
            email: result.data.email,
            phone: result.data.phone,
            email_verified: result.data.email_verified,
            phone_verified: result.data.phone_verified,
            crm_client_id: result.data.crm_client_id,
            is_active: result.data.is_active,
            addresses: result.data.addresses,
            created_at: result.data.created_at,
          }
          setUser(userData)
          localStorage.setItem("ilprimo_user", JSON.stringify(userData))
        } else {
          // Token invalid, clear auth
          setUser(null)
          localStorage.removeItem("ilprimo_user")
          localStorage.removeItem("ilprimo_token")
        }
      }).catch(() => {
        // API not available, keep cached user
      }).finally(() => {
        setAuthLoading(false)
      })
    } else {
      setAuthLoading(false)
    }
  }, [])
  
  // Listen for forced logout (401 from API)
  useEffect(() => {
    const handleForceLogout = () => {
      setUser(null)
    }
    window.addEventListener('auth:logout', handleForceLogout)
    return () => window.removeEventListener('auth:logout', handleForceLogout)
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("ilprimo_cart", JSON.stringify(cart))
  }, [cart])
  
  // Save user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("ilprimo_user", JSON.stringify(user))
    } else {
      localStorage.removeItem("ilprimo_user")
    }
  }, [user])
  
  // Save orders to localStorage
  useEffect(() => {
    localStorage.setItem("ilprimo_orders", JSON.stringify(orders))
  }, [orders])
  
  // Cart functions
  const addToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const itemKey = item.variation
        ? `${item.product.id}_var_${item.variation.variationId}`
        : item.product.id
      const existing = prev.find((i) => {
        const existingKey = i.variation
          ? `${i.product.id}_var_${i.variation.variationId}`
          : i.product.id
        return existingKey === itemKey
      })
      if (existing) {
        return prev.map((i) => {
          const existingKey = i.variation
            ? `${i.product.id}_var_${i.variation.variationId}`
            : i.product.id
          return existingKey === itemKey
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        })
      }
      return [...prev, item]
    })
  }, [])
  
  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId))
  }, [])
  
  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    )
  }, [removeFromCart])
  
  const clearCart = useCallback(() => {
    setCart([])
    setAppliedCoupon(null)
  }, [])
  
  const cartTotal = cart.reduce((total, item) => {
    const price = item.variation?.price ?? item.product.price
    return total + price * item.quantity
  }, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  
  // Coupon functions
  const discount = appliedCoupon ? calculateDiscount(appliedCoupon, cartTotal) : 0
  
  const applyCoupon = useCallback(async (code: string) => {
    try {
      const apiResult = await validateCouponApi(code)
      if (apiResult.success && apiResult.data) {
        const d = apiResult.data as { code?: string; type?: string; value?: number; min_order_value?: number; max_discount?: number }
        const couponData: Coupon = {
          code: d.code || code,
          discountType: (d.type === "fixed" ? "fixed" : "percentage") as "percentage" | "fixed",
          discountValue: d.value || 0,
          minOrderValue: d.min_order_value,
          maxDiscount: d.max_discount,
          usedCount: 0,
        }
        setAppliedCoupon(couponData)
        return { success: true, message: "Coupon applied successfully!" }
      }
    } catch {
      // Fallback to local validation
    }
    const result = validateCoupon(code, cartTotal)
    if (result.valid && result.coupon) {
      setAppliedCoupon(result.coupon)
      return { success: true, message: "Coupon applied successfully!" }
    }
    return { success: false, message: result.message || "Invalid coupon" }
  }, [cartTotal])
  
  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null)
  }, [])
  
  // Auth functions - REAL API CALLS
  const login = useCallback(async (email: string, password: string) => {
    const result = await apiLogin({ email, password })
    if (result.success && result.data) {
      const userData: User = {
        id: result.data.user.id,
        name: result.data.user.name,
        email: result.data.user.email,
        phone: result.data.user.phone,
        email_verified: result.data.user.email_verified,
        phone_verified: result.data.user.phone_verified,
        crm_client_id: result.data.user.crm_client_id,
        is_active: result.data.user.is_active,
        addresses: result.data.user.addresses,
        created_at: result.data.user.created_at,
      }
      localStorage.setItem("ilprimo_token", result.data.token)
      setUser(userData)
      return { success: true, message: "Login successful!" }
    }
    return { success: false, message: result.message || "Invalid email or password" }
  }, [])
  
  const loginWithPhone = useCallback(async (phone: string, password: string) => {
    const result = await apiLogin({ phone, password })
    if (result.success && result.data) {
      const userData: User = {
        id: result.data.user.id,
        name: result.data.user.name,
        email: result.data.user.email,
        phone: result.data.user.phone,
        email_verified: result.data.user.email_verified,
        phone_verified: result.data.user.phone_verified,
        crm_client_id: result.data.user.crm_client_id,
        is_active: result.data.user.is_active,
        addresses: result.data.user.addresses,
        created_at: result.data.user.created_at,
      }
      localStorage.setItem("ilprimo_token", result.data.token)
      setUser(userData)
      return { success: true, message: "Login successful!" }
    }
    return { success: false, message: result.message || "Invalid phone number or password" }
  }, [])
  
  const register = useCallback(async (data: RegisterData) => {
    const result = await apiRegister({
      name: data.name,
      email: data.email,
      phone: data.phone || undefined,
      password: data.password,
      password_confirmation: data.password,
    })
    if (result.success && result.data) {
      const userData: User = {
        id: result.data.user.id,
        name: result.data.user.name,
        email: result.data.user.email,
        phone: result.data.user.phone,
        email_verified: result.data.user.email_verified,
        phone_verified: result.data.user.phone_verified,
        crm_client_id: result.data.user.crm_client_id,
        is_active: result.data.user.is_active,
        addresses: result.data.user.addresses,
        created_at: result.data.user.created_at,
      }
      localStorage.setItem("ilprimo_token", result.data.token)
      setUser(userData)
      return { success: true, message: "Registration successful! Please verify your email and phone." }
    }
    return { success: false, message: result.message || "Registration failed" }
  }, [])
  
  const logout = useCallback(async () => {
    try {
      await apiLogout()
    } catch {
      // Ignore logout API errors
    }
    setUser(null)
    setOrders([]) // Clear local orders to prevent cross-user data leakage
    localStorage.removeItem("ilprimo_user")
    localStorage.removeItem("ilprimo_token")
    localStorage.removeItem("ilprimo_orders")
  }, [])
  
  // OTP functions - REAL API CALLS
  const sendEmailOTP = useCallback(async (_email: string) => {
    const result = await apiSendOtp('email')
    if (result.success) {
      return { success: true, message: "OTP sent to your email" }
    }
    return { success: false, message: result.message || "Failed to send OTP" }
  }, [])
  
  const verifyEmailOTP = useCallback(async (_email: string, otp: string) => {
    const result = await apiVerifyEmail(otp)
    if (result.success && result.data) {
      setUser(prev => prev ? { ...prev, email_verified: true } : prev)
      return { success: true, message: "Email verified successfully!" }
    }
    return { success: false, message: result.message || "Invalid OTP" }
  }, [])
  
  const sendPhoneOTP = useCallback(async (_phone: string) => {
    const result = await apiSendOtp('phone')
    if (result.success) {
      return { success: true, message: "OTP sent to your phone" }
    }
    return { success: false, message: result.message || "Failed to send OTP" }
  }, [])
  
  const verifyPhoneOTP = useCallback(async (_phone: string, otp: string) => {
    const result = await apiVerifyPhone(otp)
    if (result.success && result.data) {
      setUser(prev => prev ? { ...prev, phone_verified: true } : prev)
      return { success: true, message: "Phone verified successfully!" }
    }
    return { success: false, message: result.message || "Invalid OTP" }
  }, [])

  const updateProfile = useCallback(async (data: { name?: string; phone?: string; addresses?: any[] }) => {
    try {
      const result = await apiUpdateProfile(data)
      if (result.success && result.data) {
        const updated: User = {
          id: result.data.id,
          name: result.data.name,
          email: result.data.email,
          phone: result.data.phone,
          email_verified: result.data.email_verified,
          phone_verified: result.data.phone_verified,
          crm_client_id: result.data.crm_client_id,
          is_active: result.data.is_active,
          addresses: result.data.addresses,
          created_at: result.data.created_at,
        }
        setUser(updated)
        localStorage.setItem("ilprimo_user", JSON.stringify(updated))
        return { success: true, message: "Profile updated successfully" }
      }
      return { success: false, message: result.message || "Failed to update profile" }
    } catch (error) {
      return { success: false, message: "Failed to connect to server" }
    }
  }, [])
  
  // Order functions - REAL API CALLS
  const placeOrder = useCallback(async (
    shippingAddress: ShippingAddress,
    paymentMethod: string
  ) => {
    if (!user) {
      return { success: false, message: "Please login to place an order" }
    }
    
    if (cart.length === 0) {
      return { success: false, message: "Your cart is empty" }
    }
    
    const shipping = cartTotal >= 500 ? 0 : 25
    const finalTotal = cartTotal - discount + shipping

    try {
      const apiPayload: OrderPayload = {
        customer_name: shippingAddress.fullName,
        customer_email: user.email,
        customer_phone: shippingAddress.phone,
        shipping_address: `${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.emirate}, ${shippingAddress.country}`,
        payment_method: paymentMethod,
        coupon_code: appliedCoupon?.code,
        items: cart.map(item => ({
          product_id: Number(item.product.id) || 0,
          quantity: item.quantity,
          variation_id: item.variation?.variationId || null,
        })),
      }

      const apiResult = await createOrder(apiPayload)

      if (apiResult.success && apiResult.data) {
        const orderData = apiResult.data as { order_number?: string }
        const order: Order = {
          id: orderData.order_number || `ORD-${Date.now()}`,
          userId: String(user.id),
          items: [...cart],
          subtotal: cartTotal,
          discount,
          couponCode: appliedCoupon?.code,
          shipping,
          total: finalTotal,
          status: "pending",
          statusEn: "Pending",
          statusAr: "قيد الانتظار",
          shippingAddress,
          paymentMethod,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        setOrders((prev) => [order, ...prev])
        clearCart()
        return { success: true, orderId: order.id, message: "Order placed successfully!" }
      }
      return { success: false, message: apiResult.message || "Failed to place order" }
    } catch (error) {
      console.error("Order placement failed:", error)
      return { success: false, message: "Failed to connect to server" }
    }
  }, [user, cart, cartTotal, discount, appliedCoupon, clearCart])
  
  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discount,
        user,
        isAuthenticated: !!user,
        authLoading,
        login,
        loginWithPhone,
        register,
        logout,
        sendEmailOTP,
        verifyEmailOTP,
        sendPhoneOTP,
        verifyPhoneOTP,
        updateProfile,
        orders,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}
