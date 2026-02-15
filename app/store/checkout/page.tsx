"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ShippingAddress } from "@/lib/store/types"
import { cn } from "@/lib/utils"
import { 
  ShoppingCart, 
  ShoppingBag,
  CreditCard,
  Building,
  Truck,
  Check,
  Loader2,
  ChevronLeft,
  Tag,
  X
} from "lucide-react"
import { PageHeader } from "@/components/store/page-header"

const emirates = [
  { value: "dubai", labelEn: "Dubai", labelAr: "دبي" },
  { value: "abu-dhabi", labelEn: "Abu Dhabi", labelAr: "أبوظبي" },
  { value: "sharjah", labelEn: "Sharjah", labelAr: "الشارقة" },
  { value: "ajman", labelEn: "Ajman", labelAr: "عجمان" },
  { value: "rak", labelEn: "Ras Al Khaimah", labelAr: "رأس الخيمة" },
  { value: "fujairah", labelEn: "Fujairah", labelAr: "الفجيرة" },
  { value: "uaq", labelEn: "Umm Al Quwain", labelAr: "أم القيوين" },
]

export default function CheckoutPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const { 
    cart, 
    cartTotal, 
    isAuthenticated,
    user,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discount,
    placeOrder
  } = useStore()
  
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState("")
  const [error, setError] = useState("")
  
  const [couponCode, setCouponCode] = useState("")
  const [couponError, setCouponError] = useState("")
  
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    emirate: "",
    country: "UAE",
  })
  
  const [paymentMethod, setPaymentMethod] = useState("cod")

  // Dynamic settings from API
  const [storeSettings, setStoreSettings] = useState<{
    currency: string
    shipping_fee: number
    free_shipping_threshold: number
    payment_methods: { key: string; label_en: string; label_ar: string }[]
  }>({
    currency: "AED",
    shipping_fee: 25,
    free_shipping_threshold: 500,
    payment_methods: [
      { key: "cod", label_en: "Cash on Delivery", label_ar: "الدفع عند الاستلام" },
      { key: "bank", label_en: "Bank Transfer", label_ar: "تحويل بنكي" },
    ],
  })

  useEffect(() => {
    async function loadSettings() {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"
        const res = await fetch(`${apiBase}/settings`)
        const data = await res.json()
        if (data.success && data.data) {
          setStoreSettings(prev => ({
            currency: data.data.currency || prev.currency,
            shipping_fee: data.data.shipping_fee ?? prev.shipping_fee,
            free_shipping_threshold: data.data.free_shipping_threshold ?? prev.free_shipping_threshold,
            payment_methods: (data.data.payment_methods && data.data.payment_methods.length > 0)
              ? data.data.payment_methods
              : prev.payment_methods,
          }))
        }
      } catch (e) {
        console.error("Failed to load store settings:", e)
      }
    }
    loadSettings()
  }, [])
  
  const shipping = cartTotal >= storeSettings.free_shipping_threshold ? 0 : storeSettings.shipping_fee
  const finalTotal = cartTotal - discount + shipping
  
  const handleApplyCoupon = async () => {
    setCouponError("")
    if (!couponCode.trim()) return
    
    const result = await applyCoupon(couponCode)
    if (!result.success) {
      setCouponError(result.message)
    } else {
      setCouponCode("")
    }
  }
  
  const validateShipping = () => {
    if (!shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.address || !shippingAddress.city || !shippingAddress.emirate) {
      setError(locale === "ar" ? "الرجاء ملء جميع الحقول المطلوبة" : "Please fill in all required fields")
      return false
    }
    setError("")
    return true
  }
  
  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      router.push("/store/auth/login?redirect=/store/checkout")
      return
    }
    
    if (!validateShipping()) return
    
    setIsLoading(true)
    setError("")
    
    const result = await placeOrder(shippingAddress, paymentMethod)
    
    setIsLoading(false)
    
    if (result.success) {
      setOrderId(result.orderId || "")
      setOrderPlaced(true)
    } else {
      setError(result.message)
    }
  }
  
  // Redirect to login if not authenticated
  if (!isAuthenticated && cart.length > 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <ShoppingBag className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-2xl font-bold mb-4">{t("store.loginRequired")}</h1>
            <p className="text-muted-foreground mb-8">
              {locale === "ar" 
                ? "يجب تسجيل الدخول لإتمام عملية الشراء"
                : "You need to login to complete your purchase"
              }
            </p>
            <div className="flex flex-col gap-3">
              <Button asChild size="lg">
                <Link href="/store/auth/login?redirect=/store/checkout">
                  {t("store.login")}
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/store/auth/register?redirect=/store/checkout">
                  {t("store.register")}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  // Empty cart
  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <ShoppingCart className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-2">{t("store.emptyCart")}</h1>
            <p className="text-muted-foreground mb-6">{t("store.emptyCartDesc")}</p>
            <Button asChild size="lg">
              <Link href="/store/products">{t("store.continueShopping")}</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }
  
  // Order Success
  if (orderPlaced) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center">
              <Check className="h-12 w-12 text-accent" />
            </div>
            <h1 className="text-2xl font-bold mb-2">{t("store.orderPlaced")}</h1>
            <p className="text-muted-foreground mb-2">
              {t("store.orderNumber")}: <span className="font-mono font-bold">{orderId}</span>
            </p>
            <p className="text-muted-foreground mb-6">
              {locale === "ar"
                ? "سيتم التواصل معك قريباً لتأكيد الطلب"
                : "We will contact you shortly to confirm your order"
              }
            </p>
            <div className="flex flex-col gap-3">
              <Button asChild>
                <Link href="/store/account/orders">{t("store.viewOrders")}</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/store/products">{t("store.backToShop")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <>
      <PageHeader
        title={t("store.checkout")}
        subtitle={locale === "ar" 
          ? "أكمل طلبك بأمان"
          : "Complete your order securely"
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: locale === "ar" ? "السلة" : "Cart", href: "/store/cart" },
          { label: t("store.checkout") },
        ]}
        variant="gradient"
      />

      <div className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4">
              <div className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full",
                step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                <span className="w-6 h-6 rounded-full bg-background text-foreground flex items-center justify-center text-sm font-bold">1</span>
                <span className="hidden sm:inline">{t("store.shippingAddress")}</span>
              </div>
              <div className="w-8 h-0.5 bg-muted" />
              <div className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full",
                step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}>
                <span className="w-6 h-6 rounded-full bg-background text-foreground flex items-center justify-center text-sm font-bold">2</span>
                <span className="hidden sm:inline">{t("store.paymentMethod")}</span>
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              {/* Step 1: Shipping Address */}
              {step === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="h-5 w-5" />
                      {t("store.shippingAddress")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Saved Addresses */}
                    {user && user.addresses && user.addresses.length > 0 && (
                      <div className="space-y-3 mb-4">
                        <Label className="text-sm font-medium">
                          {locale === "ar" ? "عناوينك المحفوظة" : "Your Saved Addresses"}
                        </Label>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {user.addresses.map((addr, idx) => (
                            <div
                              key={idx}
                              className={`p-3 border rounded-lg cursor-pointer transition-all hover:border-primary/50 ${
                                shippingAddress.address === addr.address && shippingAddress.fullName === addr.fullName
                                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                                  : "border-border"
                              }`}
                              onClick={() => setShippingAddress({
                                fullName: addr.fullName || user.name,
                                phone: addr.phone || user.phone || "",
                                address: addr.address,
                                city: addr.city,
                                emirate: addr.emirate,
                                country: addr.country || "UAE",
                              })}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-primary uppercase">
                                  {addr.label || (locale === "ar" ? "عنوان" : "Address")}
                                </span>
                                {addr.isDefault && (
                                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                                    {locale === "ar" ? "افتراضي" : "Default"}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm font-medium">{addr.fullName || user.name}</p>
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                {addr.address}, {addr.city}, {addr.emirate}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                          <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">
                              {locale === "ar" ? "أو أدخل عنوان جديد" : "or enter a new address"}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">{t("store.fullName")} *</Label>
                        <Input
                          id="fullName"
                          value={shippingAddress.fullName}
                          onChange={(e) => setShippingAddress(prev => ({ ...prev, fullName: e.target.value }))}
                          placeholder={locale === "ar" ? "الاسم الكامل" : "Full Name"}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">{t("store.phone")} *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={shippingAddress.phone}
                          onChange={(e) => setShippingAddress(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+971 50 123 4567"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="address">{t("store.address")} *</Label>
                      <Textarea
                        id="address"
                        value={shippingAddress.address}
                        onChange={(e) => setShippingAddress(prev => ({ ...prev, address: e.target.value }))}
                        placeholder={locale === "ar" ? "العنوان بالتفصيل" : "Full address with building, street, area"}
                        rows={3}
                      />
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">{t("store.city")} *</Label>
                        <Input
                          id="city"
                          value={shippingAddress.city}
                          onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
                          placeholder={locale === "ar" ? "المدينة" : "City"}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emirate">{t("store.emirate")} *</Label>
                        <Select
                          value={shippingAddress.emirate}
                          onValueChange={(value) => setShippingAddress(prev => ({ ...prev, emirate: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={locale === "ar" ? "اختر الإمارة" : "Select Emirate"} />
                          </SelectTrigger>
                          <SelectContent>
                            {emirates.map((em) => (
                              <SelectItem key={em.value} value={em.value}>
                                {locale === "ar" ? em.labelAr : em.labelEn}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    {error && (
                      <p className="text-sm text-destructive">{error}</p>
                    )}
                    
                    <Button 
                      onClick={() => validateShipping() && setStep(2)} 
                      className="w-full"
                      size="lg"
                    >
                      {locale === "ar" ? "متابعة للدفع" : "Continue to Payment"}
                    </Button>
                  </CardContent>
                </Card>
              )}
              
              {/* Step 2: Payment Method */}
              {step === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      {t("store.paymentMethod")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="space-y-3">
                        {storeSettings.payment_methods.map((pm) => {
                          const icons: Record<string, React.ReactNode> = {
                            cod: <Truck className="h-5 w-5" />,
                            bank: <Building className="h-5 w-5" />,
                            card: <CreditCard className="h-5 w-5" />,
                          }
                          return (
                            <Label
                              key={pm.key}
                              htmlFor={pm.key}
                              className={cn(
                                "flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors",
                                paymentMethod === pm.key ? "border-primary bg-primary/5" : "hover:bg-muted"
                              )}
                            >
                              <RadioGroupItem value={pm.key} id={pm.key} />
                              {icons[pm.key] || <CreditCard className="h-5 w-5" />}
                              <div className="flex-1">
                                <div className="font-medium">
                                  {locale === "ar" ? pm.label_ar : pm.label_en}
                                </div>
                              </div>
                            </Label>
                          )
                        })}
                      </div>
                    </RadioGroup>
                    
                    {error && (
                      <p className="text-sm text-destructive">{error}</p>
                    )}
                    
                    <div className="flex gap-4">
                      <Button 
                        variant="outline" 
                        onClick={() => setStep(1)}
                        className="flex-1"
                      >
                        {locale === "ar" ? "رجوع" : "Back"}
                      </Button>
                      <Button 
                        onClick={handlePlaceOrder}
                        disabled={isLoading}
                        className="flex-1"
                        size="lg"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 me-2 animate-spin" />
                            {locale === "ar" ? "جاري المعالجة..." : "Processing..."}
                          </>
                        ) : (
                          t("store.placeOrder")
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
            
            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>{t("store.orderSummary")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Cart Items Preview */}
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {cart.map((item) => {
                      const itemPrice = item.variation?.price ?? item.product.price
                      return (
                        <div key={`${item.product.id}${item.variation ? `_var_${item.variation.variationId}` : ''}`} className="flex gap-3">
                          <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                            <Image
                              src={item.product.image || "/placeholder.svg"}
                              alt={locale === "ar" ? item.product.nameAr : item.product.nameEn}
                              fill
                              className="object-cover"
                            />
                            <span className="absolute -top-1 -end-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                              {item.quantity}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium line-clamp-1">
                              {locale === "ar" ? item.product.nameAr : item.product.nameEn}
                            </p>
                            {item.variation && (
                              <div className="flex flex-wrap gap-1 mt-0.5">
                                {item.variation.attributes.map((attr, i) => (
                                  <span key={i} className="text-xs bg-muted px-1.5 py-0.5 rounded-full text-muted-foreground">
                                    {attr.name}: {attr.value}
                                  </span>
                                ))}
                              </div>
                            )}
                            <p className="text-sm text-muted-foreground">
                              AED {itemPrice} x {item.quantity}
                            </p>
                          </div>
                          <span className="text-sm font-medium">
                            AED {(itemPrice * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                  
                  <Separator />
                  
                  {/* Coupon Code */}
                  {!appliedCoupon ? (
                    <div className="flex gap-2">
                      <Input
                        placeholder={locale === "ar" ? "كود الخصم" : "Coupon code"}
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1"
                      />
                      <Button variant="outline" onClick={handleApplyCoupon}>
                        <Tag className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-2 bg-accent/10 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium">{appliedCoupon.code}</span>
                      </div>
                      <Button variant="ghost" size="sm" onClick={removeCoupon}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  {couponError && <p className="text-sm text-destructive">{couponError}</p>}
                  
                  <Separator />
                  
                  {/* Price Breakdown */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t("store.subtotal")}</span>
                      <span>AED {cartTotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-accent">
                        <span>{t("store.discount")}</span>
                        <span>- AED {discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t("store.shipping")}</span>
                      <span>{shipping === 0 ? t("store.freeShipping") : `AED ${shipping}`}</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>{t("store.total")}</span>
                    <span>AED {finalTotal.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
