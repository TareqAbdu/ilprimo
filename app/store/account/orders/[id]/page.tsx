"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { fetchOrder, cancelOrder, fetchOrderInvoice } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { 
  Package, 
  ChevronLeft,
  ChevronRight,
  Truck,
  Check,
  Clock,
  XCircle,
  MapPin,
  Phone,
  User,
  CreditCard,
  RotateCcw,
  FileText,
  HelpCircle,
  Copy,
  Wrench,
  Loader2,
  Settings,
  ShieldCheck,
  CalendarClock,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { CartItem } from "@/lib/store/types"

interface ApiOrderDetail {
  order_number: string
  customer_name: string
  status: string
  subtotal: number
  discount: number
  total: number
  payment_method: string
  payment_status: string
  items: ApiOrderItem[]
  created_at: string
}

interface ApiOrderItem {
  product_name: string
  product_image: string | null
  product_sku?: string
  product_id?: number
  variation_id?: number | null
  variation_attributes: { attribute: string; value: string }[] | null
  price: number
  original_price: number | null
  sale_price: number | null
  quantity: number
  total: number
}

const statusMap: Record<string, { en: string; ar: string }> = {
  pending: { en: "Pending", ar: "قيد الانتظار" },
  processing: { en: "Processing", ar: "قيد المعالجة" },
  shipped: { en: "Shipped", ar: "تم الشحن" },
  delivered: { en: "Delivered", ar: "تم التسليم" },
  cancelled: { en: "Cancelled", ar: "ملغي" },
}

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { locale, t } = useI18n()
  const { user, isAuthenticated, authLoading, addToCart, orders: localOrders } = useStore()
  const { toast } = useToast()
  const isRTL = locale === "ar"

  const [order, setOrder] = useState<ApiOrderDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  
  const orderNumber = params.id as string
  
  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/store/auth/login?redirect=/store/account/orders")
    }
  }, [isAuthenticated, user, router])

  // Fetch order from API
  useEffect(() => {
    async function loadOrder() {
      try {
        const result = await fetchOrder(orderNumber)
        if (result.success && result.data) {
          setOrder(result.data as ApiOrderDetail)
        }
      } catch (error) {
        console.error("Failed to fetch order:", error)
      } finally {
        setLoading(false)
      }
    }
    if (orderNumber) {
      loadOrder()
    }
  }, [orderNumber])

  // Don't render content until auth is confirmed
  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
  if (!isAuthenticated || !user) {
    return null
  }

  // Loading state
  if (loading) {
    return (
      <div className="py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center py-20">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">
              {locale === "ar" ? "جاري تحميل تفاصيل الطلب..." : "Loading order details..."}
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Fall back to local order if API didn't return
  if (!order) {
    const localOrder = localOrders.find(o => o.id === orderNumber)
    if (localOrder) {
      setOrder({
        order_number: localOrder.id,
        customer_name: user.name,
        status: localOrder.status,
        subtotal: localOrder.subtotal,
        discount: localOrder.discount,
        total: localOrder.total,
        payment_method: localOrder.paymentMethod,
        payment_status: "pending",
        items: localOrder.items.map(item => ({
          product_name: locale === "ar" ? item.product.nameAr : item.product.nameEn,
          product_image: item.product.image,
          product_id: Number(item.product.id) || 0,
          variation_id: item.variation?.variationId || null,
          variation_attributes: item.variation?.attributes?.map(a => ({ attribute: a.name, value: a.value })) || null,
          price: item.product.price,
          original_price: item.product.originalPrice || null,
          sale_price: item.product.sale_price || null,
          quantity: item.quantity,
          total: item.product.price * item.quantity,
        })),
        created_at: localOrder.createdAt,
      })
      return null // Will re-render with the order set
    }

    return (
      <div className="py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center py-20">
            <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-semibold mb-3">
              {locale === "ar" ? "الطلب غير موجود" : "Order Not Found"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {locale === "ar" ? "لم نتمكن من العثور على هذا الطلب" : "We couldn't find this order"}
            </p>
            <Button asChild>
              <Link href="/store/account/orders">
                <ChevronLeft className={cn("h-4 w-4 me-1", isRTL && "rotate-180")} />
                {t("store.myOrders")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <Check className="h-5 w-5" />
      case "shipped":
        return <Truck className="h-5 w-5" />
      case "cancelled":
        return <XCircle className="h-5 w-5" />
      default:
        return <Clock className="h-5 w-5" />
    }
  }
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-500"
      case "shipped":
        return "bg-blue-500"
      case "processing":
        return "bg-amber-500"
      case "cancelled":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }
  
  const orderSteps = [
    { 
      id: "pending", 
      labelEn: "Order Placed", 
      labelAr: "تم الطلب",
      icon: Package 
    },
    { 
      id: "processing", 
      labelEn: "Processing", 
      labelAr: "قيد المعالجة",
      icon: Clock 
    },
    { 
      id: "shipped", 
      labelEn: "Shipped", 
      labelAr: "تم الشحن",
      icon: Truck 
    },
    { 
      id: "delivered", 
      labelEn: "Delivered", 
      labelAr: "تم التسليم",
      icon: Check 
    },
  ]
  
  const getCurrentStepIndex = () => {
    if (order.status === "cancelled") return -1
    return orderSteps.findIndex(step => step.id === order.status)
  }
  
  const currentStep = getCurrentStepIndex()
  const shipping = order.total >= 500 ? 0 : 25
  
  const copyOrderId = () => {
    navigator.clipboard.writeText(order.order_number)
    toast({
      title: locale === "ar" ? "تم النسخ" : "Copied",
      description: locale === "ar" ? "تم نسخ رقم الطلب" : "Order number copied to clipboard",
    })
  }

  const handleReorder = () => {
    for (const item of order.items) {
      const cartItem: CartItem = {
        product: {
          id: String(item.product_id || 0),
          nameEn: item.product_name,
          nameAr: item.product_name,
          descriptionEn: "",
          descriptionAr: "",
          price: item.price,
          image: item.product_image || "/placeholder.svg",
          images: item.product_image ? [item.product_image] : [],
          category: "",
          categoryEn: "",
          categoryAr: "",
          brand: "",
          rating: 0,
          reviews: 0,
          stock: 99,
          features: [],
          specifications: [],
        },
        quantity: item.quantity,
        variation: item.variation_id ? {
          variationId: item.variation_id,
          sku: item.product_sku || "",
          price: item.price,
          attributes: item.variation_attributes?.map(a => ({ name: a.attribute, value: a.value })) || [],
        } : undefined,
      }
      addToCart(cartItem)
    }
    toast({
      title: locale === "ar" ? "تمت الإضافة" : "Added to Cart",
      description: locale === "ar" 
        ? `تمت إضافة ${order.items.length} منتجات إلى السلة` 
        : `${order.items.length} items added to your cart`,
    })
    router.push("/store/cart")
  }

  const handleCancelOrder = async () => {
    setActionLoading(true)
    try {
      const result = await cancelOrder(order.order_number)
      if (result.success) {
        setOrder({ ...order, status: "cancelled" })
        toast({
          title: locale === "ar" ? "تم الإلغاء" : "Order Cancelled",
          description: locale === "ar" ? "تم إلغاء الطلب بنجاح" : "Your order has been cancelled successfully",
        })
      } else {
        toast({
          title: locale === "ar" ? "خطأ" : "Error",
          description: result.message || (locale === "ar" ? "فشل إلغاء الطلب" : "Failed to cancel order"),
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: locale === "ar" ? "خطأ" : "Error",
        description: locale === "ar" ? "فشل الاتصال بالخادم" : "Failed to connect to server",
        variant: "destructive",
      })
    } finally {
      setActionLoading(false)
      setCancelDialogOpen(false)
    }
  }

  const handleDownloadInvoice = async () => {
    setActionLoading(true)
    try {
      const result = await fetchOrderInvoice(order.order_number)
      if (result.success && result.data) {
        const invoiceData = result.data
        const invoiceHtml = generateInvoiceHtml(invoiceData)
        const win = window.open("", "_blank")
        if (win) {
          win.document.write(invoiceHtml)
          win.document.close()
        }
      } else {
        toast({
          title: locale === "ar" ? "خطأ" : "Error",
          description: locale === "ar" ? "فشل تحميل الفاتورة" : "Failed to load invoice",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: locale === "ar" ? "خطأ" : "Error",
        description: locale === "ar" ? "فشل الاتصال بالخادم" : "Failed to connect to server",
        variant: "destructive",
      })
    } finally {
      setActionLoading(false)
    }
  }

  const handleNeedHelp = () => {
    router.push(`/store/account/tickets/new?order=${order.order_number}`)
  }
  
  return (
    <div className="py-8 lg:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6 -ms-4">
            <Link href="/store/account/orders">
              <ChevronLeft className={cn("h-4 w-4 me-1", isRTL && "rotate-180")} />
              {t("store.myOrders")}
            </Link>
          </Button>
          
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl lg:text-3xl font-bold">
                  {locale === "ar" ? "تفاصيل الطلب" : "Order Details"}
                </h1>
                <Badge variant="outline" className={cn("gap-1 text-white", getStatusColor(order.status))}>
                  {getStatusIcon(order.status)}
                  {locale === "ar" ? statusMap[order.status]?.ar : statusMap[order.status]?.en || order.status}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="font-mono">{order.order_number}</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={copyOrderId}>
                  <Copy className="h-3 w-3" />
                </Button>
                <span>|</span>
                <span>
                  {new Date(order.created_at).toLocaleDateString(
                    locale === "ar" ? "ar-AE" : "en-US",
                    { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }
                  )}
                </span>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" className="bg-transparent" onClick={handleNeedHelp}>
                <HelpCircle className="h-4 w-4 me-2" />
                {locale === "ar" ? "المساعدة" : "Help"}
              </Button>
              <Button variant="outline" className="bg-transparent" onClick={handleDownloadInvoice}>
                <FileText className="h-4 w-4 me-2" />
                {locale === "ar" ? "الفاتورة" : "Invoice"}
              </Button>
            </div>
          </div>
          
          {/* Order Progress */}
          {order.status !== "cancelled" && (
            <Card className="mb-8 border-0 shadow-lg overflow-hidden">
              <CardHeader className="bg-muted/50">
                <CardTitle className="text-lg">
                  {locale === "ar" ? "حالة الطلب" : "Order Progress"}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="relative">
                  {/* Progress Line */}
                  <div className="absolute top-5 start-5 end-5 h-0.5 bg-muted">
                    <div 
                      className="h-full bg-primary transition-all duration-500"
                      style={{ width: `${(currentStep / (orderSteps.length - 1)) * 100}%` }}
                    />
                  </div>
                  
                  {/* Steps */}
                  <div className="relative flex justify-between">
                    {orderSteps.map((step, index) => {
                      const StepIcon = step.icon
                      const isCompleted = index <= currentStep
                      const isCurrent = index === currentStep
                      
                      return (
                        <div key={step.id} className="flex flex-col items-center">
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors",
                            isCompleted 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-muted text-muted-foreground",
                            isCurrent && "ring-4 ring-primary/20"
                          )}>
                            <StepIcon className="h-5 w-5" />
                          </div>
                          <span className={cn(
                            "mt-2 text-xs font-medium text-center",
                            isCompleted ? "text-foreground" : "text-muted-foreground"
                          )}>
                            {locale === "ar" ? step.labelAr : step.labelEn}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Order Items */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    {locale === "ar" ? "المنتجات" : "Order Items"} ({order.items.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-4 hover:bg-muted/30 transition-colors">
                        <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-muted">
                          <Image
                            src={item.product_image || "/placeholder.svg"}
                            alt={item.product_name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium line-clamp-2">
                            {item.product_name}
                          </h4>
                          {item.variation_attributes && item.variation_attributes.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {item.variation_attributes.map((attr, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">
                                  {attr.attribute}: {attr.value}
                                </Badge>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm text-muted-foreground">
                              AED {item.price.toFixed(2)} x {item.quantity}
                            </span>
                            <span className="font-semibold">
                              AED {item.total.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Price Summary */}
                  <div className="p-4 bg-muted/30 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("store.subtotal")}</span>
                      <span>AED {order.subtotal.toFixed(2)}</span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{locale === "ar" ? "الخصم" : "Discount"}</span>
                        <span className="text-red-500">-AED {order.discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("store.shipping")}</span>
                      <span>{shipping === 0 ? t("store.freeShipping") : `AED ${shipping.toFixed(2)}`}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>{t("store.total")}</span>
                      <span className="text-primary">AED {order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Actions */}
              <div className="flex flex-wrap gap-3 mt-6">
                <Button className="flex-1 sm:flex-none" onClick={handleReorder}>
                  <RotateCcw className="h-4 w-4 me-2" />
                  {locale === "ar" ? "إعادة الطلب" : "Reorder"}
                </Button>
                {(order.status === "pending" || order.status === "processing") && (
                  <Button 
                    variant="destructive" 
                    className="flex-1 sm:flex-none"
                    onClick={() => setCancelDialogOpen(true)}
                  >
                    <XCircle className="h-4 w-4 me-2" />
                    {locale === "ar" ? "إلغاء الطلب" : "Cancel Order"}
                  </Button>
                )}
              </div>

              {/* Request Service CTA */}
              <Card className="mt-6 border-0 shadow-lg overflow-hidden bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Wrench className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">
                        {locale === "ar" ? "هل تحتاج تركيب أو إصلاح؟" : "Need Installation or Repair?"}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {locale === "ar" 
                          ? "اطلب خدمة تركيب أو إصلاح أو صيانة احترافية لمنتجات طلبك"
                          : "Request professional installation, repair, or maintenance for your order products"
                        }
                      </p>
                    </div>
                    <Button asChild size="lg" className="w-full sm:w-auto">
                      <Link href={`/services/request?order_id=${orderNumber}`}>
                        <Wrench className="h-4 w-4 me-2" />
                        {locale === "ar" ? "طلب خدمة" : "Request Service"}
                      </Link>
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 pt-5 border-t border-primary/10">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Settings className="h-4 w-4 text-primary" />
                      {locale === "ar" ? "تركيب احترافي" : "Professional Installation"}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      {locale === "ar" ? "إصلاح وصيانة" : "Repair & Maintenance"}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarClock className="h-4 w-4 text-primary" />
                      {locale === "ar" ? "عقود صيانة سنوية" : "Annual Maintenance"}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Order Info */}
            <div className="space-y-6">
              {/* Payment Method */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    {t("store.paymentMethod")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    {order.payment_method === "cod" ? (
                      <>
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Truck className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{t("store.cashOnDelivery")}</p>
                          <p className="text-xs text-muted-foreground">
                            {locale === "ar" ? "الدفع عند الاستلام" : "Pay when you receive"}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <CreditCard className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{t("store.bankTransfer")}</p>
                          <p className="text-xs text-muted-foreground">
                            {locale === "ar" ? "تحويل بنكي" : "Bank Transfer"}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
              
              {/* Need Help */}
              <Card className="border-0 shadow-lg bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">
                        {locale === "ar" ? "تحتاج مساعدة؟" : "Need Help?"}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        {locale === "ar" 
                          ? "أرسل تذكرة دعم وسنساعدك"
                          : "Submit a support ticket and we'll help you"
                        }
                      </p>
                      <Button size="sm" variant="outline" className="bg-transparent" onClick={handleNeedHelp}>
                        {locale === "ar" ? "إرسال تذكرة" : "Submit Ticket"}
                        <ChevronRight className={cn("h-4 w-4 ms-1", isRTL && "rotate-180")} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Order Confirmation Dialog */}
      <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {locale === "ar" ? "إلغاء الطلب" : "Cancel Order"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {locale === "ar" 
                ? `هل أنت متأكد من إلغاء الطلب ${order.order_number}؟ لا يمكن التراجع عن هذا الإجراء.`
                : `Are you sure you want to cancel order ${order.order_number}? This action cannot be undone.`
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={actionLoading}>
              {locale === "ar" ? "لا، احتفظ بالطلب" : "No, Keep Order"}
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleCancelOrder}
              disabled={actionLoading}
            >
              {actionLoading ? (
                <>
                  <Loader2 className="h-4 w-4 me-2 animate-spin" />
                  {locale === "ar" ? "جاري الإلغاء..." : "Cancelling..."}
                </>
              ) : (
                <>
                  {locale === "ar" ? "نعم، إلغاء الطلب" : "Yes, Cancel Order"}
                </>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

// Generate a printable invoice HTML
function generateInvoiceHtml(invoice: any): string {
  const items = invoice.items || []
  const itemsHtml = items.map((item: any) => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.sku || '-'}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">AED ${item.unit_price.toFixed(2)}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">AED ${item.total.toFixed(2)}</td>
    </tr>
  `).join('')

  return `<!DOCTYPE html>
<html>
<head>
  <title>Invoice ${invoice.invoice_number}</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #333; }
    .header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 40px; }
    .company-name { font-size: 24px; font-weight: bold; color: #1a1a2e; }
    .invoice-title { font-size: 28px; color: #1a1a2e; text-align: right; }
    .invoice-meta { text-align: right; margin-top: 8px; color: #666; }
    .details { display: flex; justify-content: space-between; margin-bottom: 30px; }
    .details-block h3 { margin: 0 0 8px; font-size: 14px; color: #666; text-transform: uppercase; }
    .details-block p { margin: 2px 0; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
    th { background: #f8f9fa; padding: 12px 10px; text-align: left; font-size: 13px; color: #666; text-transform: uppercase; border-bottom: 2px solid #ddd; }
    .totals { text-align: right; }
    .totals table { width: 300px; margin-left: auto; }
    .totals td { padding: 6px 10px; }
    .total-row { font-size: 18px; font-weight: bold; border-top: 2px solid #333; }
    .footer { margin-top: 60px; text-align: center; color: #999; font-size: 12px; }
    @media print { body { padding: 0; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company-name">${invoice.company?.name || 'ILPRIMO For Tech'}</div>
      <p style="color:#666; margin-top:4px;">${invoice.company?.address || ''}</p>
      <p style="color:#666;">${invoice.company?.phone || ''}</p>
      <p style="color:#666;">${invoice.company?.email || ''}</p>
    </div>
    <div>
      <div class="invoice-title">INVOICE</div>
      <div class="invoice-meta">
        <p><strong>${invoice.invoice_number}</strong></p>
        <p>Date: ${invoice.date}</p>
        <p>Due: ${invoice.due_date}</p>
      </div>
    </div>
  </div>

  <div class="details">
    <div class="details-block">
      <h3>Bill To</h3>
      <p><strong>${invoice.customer?.name || ''}</strong></p>
      <p>${invoice.customer?.email || ''}</p>
      <p>${invoice.customer?.phone || ''}</p>
    </div>
    <div class="details-block" style="text-align:right;">
      <h3>Order</h3>
      <p>#${invoice.order_number}</p>
      <p>Payment: ${invoice.payment_method === 'cod' ? 'Cash on Delivery' : invoice.payment_method}</p>
      <p>Status: ${invoice.status}</p>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Item</th>
        <th style="text-align:center;">SKU</th>
        <th style="text-align:center;">Qty</th>
        <th style="text-align:right;">Price</th>
        <th style="text-align:right;">Total</th>
      </tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>

  <div class="totals">
    <table>
      <tr><td>Subtotal:</td><td style="text-align:right;">AED ${invoice.subtotal?.toFixed(2) || '0.00'}</td></tr>
      ${invoice.discount > 0 ? `<tr><td>Discount:</td><td style="text-align:right; color:red;">-AED ${invoice.discount.toFixed(2)}</td></tr>` : ''}
      ${invoice.vat > 0 ? `<tr><td>VAT (5%):</td><td style="text-align:right;">AED ${invoice.vat.toFixed(2)}</td></tr>` : ''}
      <tr class="total-row"><td>Total:</td><td style="text-align:right;">AED ${invoice.total?.toFixed(2) || '0.00'}</td></tr>
    </table>
  </div>

  <div class="footer">
    <p>Thank you for your business!</p>
    <p>${invoice.company?.name || 'ILPRIMO For Tech'} | ${invoice.company?.email || ''} | ${invoice.company?.phone || ''}</p>
  </div>
  <script>window.print();</script>
</body>
</html>`
}
