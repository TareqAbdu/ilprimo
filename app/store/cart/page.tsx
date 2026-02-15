"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { 
  ShoppingCart, 
  Minus, 
  Plus, 
  Trash2, 
  Tag,
  ArrowRight,
  ShoppingBag,
  Truck,
  X,
  Check,
  Shield,
  RefreshCw,
  ChevronRight
} from "lucide-react"
import { PageHeader } from "@/components/store/page-header"

export default function CartPage() {
  const { locale, t } = useI18n()
  const isRTL = locale === "ar"
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    cartTotal, 
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discount
  } = useStore()
  
  const [couponCode, setCouponCode] = useState("")
  const [couponError, setCouponError] = useState("")
  const [couponSuccess, setCouponSuccess] = useState("")
  
  const shipping = cartTotal >= 500 ? 0 : 25
  const finalTotal = cartTotal - discount + shipping
  
  const handleApplyCoupon = async () => {
    setCouponError("")
    setCouponSuccess("")
    
    if (!couponCode.trim()) {
      setCouponError(locale === "ar" ? "الرجاء إدخال كود الخصم" : "Please enter a coupon code")
      return
    }
    
    const result = await applyCoupon(couponCode)
    if (result.success) {
      setCouponSuccess(result.message)
      setCouponCode("")
    } else {
      setCouponError(result.message)
    }
  }
  
  const handleRemoveCoupon = () => {
    removeCoupon()
    setCouponSuccess("")
    setCouponError("")
  }
  
  if (cart.length === 0) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="w-28 h-28 mx-auto mb-8 rounded-full bg-muted flex items-center justify-center">
              <ShoppingCart className="h-14 w-14 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-3">{t("store.emptyCart")}</h1>
            <p className="text-muted-foreground mb-8">{t("store.emptyCartDesc")}</p>
            <Button asChild size="lg" className="min-w-[200px]">
              <Link href="/store/products">
                <ShoppingBag className="h-5 w-5 me-2" />
                {t("store.continueShopping")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <>
      <PageHeader
        title={t("store.cart")}
        subtitle={locale === "ar" 
          ? `${cart.length} ${cart.length === 1 ? "منتج" : "منتجات"} في سلة التسوق`
          : `${cart.length} ${cart.length === 1 ? "item" : "items"} in your cart`
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.cart") },
        ]}
        variant="gradient"
      />

      <div className="py-8 lg:py-12 bg-muted/30">
        <div className="container mx-auto px-4">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/store" className="hover:text-primary transition-colors">
            {locale === "ar" ? "المتجر" : "Store"}
          </Link>
          <ChevronRight className={cn("h-4 w-4", isRTL && "rotate-180")} />
          <span className="text-foreground font-medium">{t("store.cart")}</span>
        </nav>
        
        <h1 className="text-3xl lg:text-4xl font-bold mb-8">
          {t("store.cart")} 
          <span className="text-muted-foreground font-normal text-xl ms-2">
            ({cart.reduce((acc, item) => acc + item.quantity, 0)} {locale === "ar" ? "منتج" : "items"})
          </span>
        </h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-3 bg-muted/50 rounded-xl text-sm font-medium text-muted-foreground">
              <div className="col-span-6">{locale === "ar" ? "المنتج" : "Product"}</div>
              <div className="col-span-2 text-center">{locale === "ar" ? "السعر" : "Price"}</div>
              <div className="col-span-2 text-center">{locale === "ar" ? "الكمية" : "Quantity"}</div>
              <div className="col-span-2 text-end">{locale === "ar" ? "المجموع" : "Total"}</div>
            </div>
            
            {cart.map((item) => (
              <Card key={item.product.id} className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 md:p-6">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    {/* Product Info */}
                    <div className="md:col-span-6 flex gap-4">
                      <Link 
                        href={`/store/products/${item.product.slug || item.product.id}`}
                        className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-muted group"
                      >
                        <Image
                          src={item.product.image || "/placeholder.svg"}
                          alt={locale === "ar" ? item.product.nameAr : item.product.nameEn}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/store/products/${item.product.slug || item.product.id}`}>
                          <h3 className="font-semibold hover:text-primary transition-colors line-clamp-2 mb-1">
                            {locale === "ar" ? item.product.nameAr : item.product.nameEn}
                          </h3>
                        </Link>
                        {item.variation && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {item.variation.attributes.map((attr, i) => (
                              <span key={i} className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                                {attr.name}: {attr.value}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="text-sm text-muted-foreground mb-2">{item.product.brand}</p>
                        {item.product.stock <= 5 && item.product.stock > 0 && (
                          <Badge variant="outline" className="text-orange-500 border-orange-500 text-xs">
                            {locale === "ar" ? `${item.product.stock} قطع متبقية` : `Only ${item.product.stock} left`}
                          </Badge>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-destructive -ms-2 mt-2 md:hidden"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Trash2 className="h-4 w-4 me-1" />
                          {locale === "ar" ? "إزالة" : "Remove"}
                        </Button>
                      </div>
                    </div>
                    
                    {/* Price */}
                    <div className="md:col-span-2 text-center hidden md:block">
                      <span className="font-medium">AED {item.variation?.price ?? item.product.price}</span>
                      {item.product.originalPrice && (
                        <span className="block text-xs text-muted-foreground line-through">
                          AED {item.product.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    {/* Quantity */}
                    <div className="md:col-span-2 flex justify-center">
                      <div className="flex items-center border rounded-xl bg-background">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-e-none"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-10 text-center font-semibold">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-s-none"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Total & Remove */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4">
                      <div className="text-end">
                        <div className="font-bold text-lg">
                          AED {((item.variation?.price ?? item.product.price) * item.quantity).toFixed(2)}
                        </div>
                        <div className="text-xs text-muted-foreground md:hidden">
                          AED {item.variation?.price ?? item.product.price} x {item.quantity}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive hidden md:flex"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {/* Continue Shopping */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <Button variant="outline" asChild className="bg-transparent">
                <Link href="/store/products">
                  <ShoppingBag className="h-4 w-4 me-2" />
                  {t("store.continueShopping")}
                </Link>
              </Button>
              
              {/* Trust Badges - Mobile */}
              <div className="flex gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Shield className="h-4 w-4" />
                  <span className="hidden sm:inline">{locale === "ar" ? "دفع آمن" : "Secure"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Truck className="h-4 w-4" />
                  <span className="hidden sm:inline">{locale === "ar" ? "شحن سريع" : "Fast Shipping"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <RefreshCw className="h-4 w-4" />
                  <span className="hidden sm:inline">{locale === "ar" ? "إرجاع سهل" : "Easy Returns"}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 shadow-lg border-0">
              <CardHeader className="bg-muted/50">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  {t("store.orderSummary")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Coupon Code */}
                <div>
                  <label className="text-sm font-medium mb-3 block">
                    {t("store.couponCode")}
                  </label>
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between p-3 bg-accent/10 rounded-xl border border-accent">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-accent" />
                        <span className="font-semibold">{appliedCoupon.code}</span>
                        <Badge variant="secondary" className="text-xs">
                          {appliedCoupon.type === "percentage" 
                            ? `-${appliedCoupon.value}%`
                            : `-AED ${appliedCoupon.value}`
                          }
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleRemoveCoupon}
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        placeholder={locale === "ar" ? "أدخل كود الخصم" : "Enter code"}
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className="flex-1 uppercase"
                      />
                      <Button onClick={handleApplyCoupon} variant="secondary">
                        {t("store.applyCoupon")}
                      </Button>
                    </div>
                  )}
                  {couponError && (
                    <p className="text-sm text-destructive mt-2 flex items-center gap-1">
                      <X className="h-4 w-4" />
                      {couponError}
                    </p>
                  )}
                  {couponSuccess && (
                    <p className="text-sm text-accent mt-2 flex items-center gap-1">
                      <Check className="h-4 w-4" />
                      {couponSuccess}
                    </p>
                  )}
                </div>
                
                <Separator />
                
                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("store.subtotal")}</span>
                    <span className="font-medium">AED {cartTotal.toFixed(2)}</span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-accent">
                      <span className="flex items-center gap-1">
                        <Tag className="h-4 w-4" />
                        {t("store.discount")}
                      </span>
                      <span className="font-medium">- AED {discount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("store.shipping")}</span>
                    <span className="font-medium">
                      {shipping === 0 ? (
                        <span className="text-accent">{t("store.freeShipping")}</span>
                      ) : (
                        `AED ${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  
                  {cartTotal < 500 && (
                    <div className="flex items-start gap-2 p-3 bg-primary/5 rounded-lg">
                      <Truck className="h-4 w-4 text-primary mt-0.5" />
                      <p className="text-xs text-muted-foreground">
                        {locale === "ar" 
                          ? `أضف ${(500 - cartTotal).toFixed(0)} درهم للحصول على شحن مجاني!`
                          : `Add AED ${(500 - cartTotal).toFixed(0)} more for free shipping!`
                        }
                      </p>
                    </div>
                  )}
                </div>
                
                <Separator />
                
                {/* Total */}
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">{t("store.total")}</span>
                  <div className="text-end">
                    <span className="text-2xl font-bold text-primary">AED {finalTotal.toFixed(2)}</span>
                    <p className="text-xs text-muted-foreground">
                      {locale === "ar" ? "شامل الضريبة" : "VAT included"}
                    </p>
                  </div>
                </div>
                
                {/* Checkout Button */}
                <Button asChild size="lg" className="w-full h-12 text-base">
                  <Link href="/store/checkout">
                    {t("store.proceedToCheckout")}
                    <ArrowRight className={cn("h-5 w-5 ms-2", isRTL && "rotate-180")} />
                  </Link>
                </Button>
                
                {/* Available Coupons Info */}
                <div className="pt-4 border-t">
                  <p className="text-xs text-muted-foreground text-center mb-2">
                    {locale === "ar" ? "كوبونات متاحة:" : "Available coupons:"}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {["WELCOME10", "SAVE20", "FLAT50"].map((code) => (
                      <Badge 
                        key={code} 
                        variant="outline" 
                        className="cursor-pointer hover:bg-muted"
                        onClick={() => {
                          setCouponCode(code)
                        }}
                      >
                        {code}
                      </Badge>
                    ))}
                  </div>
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
