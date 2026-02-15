"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { fetchMyOrders, cancelOrder, fetchOrderInvoice } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
  ShoppingBag,
  Truck,
  Check,
  Clock,
  XCircle,
  MoreHorizontal,
  Eye,
  RotateCcw,
  FileText,
  HelpCircle,
  Wrench,
  Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import type { CartItem } from "@/lib/store/types"

interface ApiOrder {
  id: number
  order_number: string
  total: number
  subtotal: number
  discount: number
  status: string
  payment_method: string
  payment_status: string
  shipping_address: string
  items: ApiOrderItem[]
  items_count: number
  created_at: string
  shipped_at: string | null
  delivered_at: string | null
  cancelled_at: string | null
}

interface ApiOrderItem {
  id: number
  product_id: number
  product_name: string
  product_sku: string
  product_image: string | null
  variation_id: number | null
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

export default function OrdersPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const { user, isAuthenticated, authLoading, addToCart, orders: localOrders } = useStore()
  const { toast } = useToast()
  const isRTL = locale === "ar"

  const [apiOrders, setApiOrders] = useState<ApiOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
  const [cancellingOrder, setCancellingOrder] = useState<string | null>(null)
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  
  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/store/auth/login?redirect=/store/account/orders")
    }
  }, [authLoading, isAuthenticated, router])

  // Fetch orders from API only after auth is confirmed
  useEffect(() => {
    if (authLoading || !isAuthenticated) return
    async function loadOrders() {
      try {
        const result = await fetchMyOrders()
        if (result.success && Array.isArray(result.data)) {
          setApiOrders(result.data)
        }
      } catch (error) {
        console.error("Failed to fetch orders:", error)
      } finally {
        setLoading(false)
      }
    }
    loadOrders()
  }, [authLoading, isAuthenticated])

  // Don't render content until auth is confirmed
  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
  if (!isAuthenticated || !user) return null

  // Use API orders only -- local orders are unreliable across different users
  const orders = apiOrders.length > 0 ? apiOrders : (loading ? [] : localOrders.map(o => ({
    id: 0,
    order_number: o.id,
    total: o.total,
    subtotal: o.subtotal,
    discount: o.discount,
    status: o.status,
    payment_method: o.paymentMethod,
    payment_status: "pending",
    shipping_address: "",
    items: o.items.map((item, idx) => ({
      id: idx,
      product_id: Number(item.product.id) || 0,
      product_name: locale === "ar" ? item.product.nameAr : item.product.nameEn,
      product_sku: "",
      product_image: item.product.image,
      variation_id: item.variation?.variationId || null,
      variation_attributes: item.variation?.attributes?.map(a => ({ attribute: a.name, value: a.value })) || null,
      price: item.product.price,
      original_price: item.product.originalPrice || null,
      sale_price: item.product.sale_price || null,
      quantity: item.quantity,
      total: item.product.price * item.quantity,
    })),
    items_count: o.items.length,
    created_at: o.createdAt,
    shipped_at: null,
    delivered_at: null,
    cancelled_at: null,
  } as ApiOrder)))
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <Check className="h-4 w-4" />
      case "shipped":
        return <Truck className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-500/10 text-green-600 border-green-500/20"
      case "shipped":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20"
      case "processing":
        return "bg-amber-500/10 text-amber-600 border-amber-500/20"
      case "cancelled":
        return "bg-red-500/10 text-red-600 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20"
    }
  }

  const handleReorder = (order: ApiOrder) => {
    for (const item of order.items) {
      const cartItem: CartItem = {
        product: {
          id: String(item.product_id),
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
          sku: item.product_sku,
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

  const handleCancelOrder = async (orderNumber: string) => {
    setActionLoading(orderNumber)
    try {
      const result = await cancelOrder(orderNumber)
      if (result.success) {
        setApiOrders(prev => prev.map(o => 
          o.order_number === orderNumber 
            ? { ...o, status: "cancelled", cancelled_at: new Date().toISOString() }
            : o
        ))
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
      setActionLoading(null)
      setCancelDialogOpen(false)
      setCancellingOrder(null)
    }
  }

  const handleDownloadInvoice = async (orderNumber: string) => {
    setActionLoading(orderNumber + "-invoice")
    try {
      const result = await fetchOrderInvoice(orderNumber)
      if (result.success && result.data) {
        // Open invoice in new window for printing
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
      setActionLoading(null)
    }
  }

  const handleNeedHelp = (orderNumber: string) => {
    router.push(`/store/account/tickets/new?order=${orderNumber}`)
  }

  const handleRequestService = (orderId: number, orderNumber: string) => {
    router.push(`/services/request?order_id=${orderId}`)
  }
  
  return (
    <>
      <PageHeader
        title={t("store.myOrders")}
        subtitle={locale === "ar" 
          ? `لديك ${orders.length} طلب`
          : `You have ${orders.length} order${orders.length !== 1 ? "s" : ""}`
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: t("store.myOrders") },
        ]}
        variant="gradient"
      />

      <div className="py-8 lg:py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-1">
                <AccountSidebar />
              </div>
              
              {/* Main Content */}
              <div className="lg:col-span-3">
                {loading ? (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="py-20 text-center">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
                      <p className="text-muted-foreground">
                        {locale === "ar" ? "جاري تحميل الطلبات..." : "Loading orders..."}
                      </p>
                    </CardContent>
                  </Card>
                ) : orders.length === 0 ? (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="py-20 text-center">
                      <div className="w-28 h-28 mx-auto mb-8 rounded-full bg-muted flex items-center justify-center">
                        <Package className="h-14 w-14 text-muted-foreground" />
                      </div>
                      <h2 className="text-2xl font-semibold mb-3">{t("store.noOrders")}</h2>
                      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                        {locale === "ar" 
                          ? "لم تقم بأي طلب بعد. ابدأ التسوق الآن واستمتع بعروضنا المميزة!"
                          : "You haven't placed any orders yet. Start shopping now and enjoy our special offers!"
                        }
                      </p>
                      <Button asChild size="lg">
                        <Link href="/store/products">
                          <ShoppingBag className="h-5 w-5 me-2" />
                          {t("store.startShopping")}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    {/* Desktop Table View */}
                    <Card className="hidden md:block border-0 shadow-lg overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/50 hover:bg-muted/50">
                            <TableHead className="font-semibold">{locale === "ar" ? "رقم الطلب" : "Order ID"}</TableHead>
                            <TableHead className="font-semibold">{locale === "ar" ? "التاريخ" : "Date"}</TableHead>
                            <TableHead className="font-semibold">{locale === "ar" ? "المنتجات" : "Items"}</TableHead>
                            <TableHead className="font-semibold">{locale === "ar" ? "الإجمالي" : "Total"}</TableHead>
                            <TableHead className="font-semibold">{locale === "ar" ? "الحالة" : "Status"}</TableHead>
                            <TableHead className="font-semibold text-end">{locale === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {orders.map((order) => (
                            <TableRow key={order.order_number} className="group">
                              <TableCell>
                                <Link 
                                  href={`/store/account/orders/${order.order_number}`}
                                  className="font-mono font-medium text-primary hover:underline"
                                >
                                  {order.order_number}
                                </Link>
                              </TableCell>
                              <TableCell className="text-muted-foreground">
                                {new Date(order.created_at).toLocaleDateString(
                                  locale === "ar" ? "ar-AE" : "en-US",
                                  { year: "numeric", month: "short", day: "numeric" }
                                )}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <div className="flex -space-x-2">
                                    {order.items.slice(0, 3).map((item, index) => (
                                      <div 
                                        key={item.id} 
                                        className="relative w-8 h-8 rounded-lg overflow-hidden border-2 border-background"
                                        style={{ zIndex: 3 - index }}
                                      >
                                        <Image
                                          src={item.product_image || "/placeholder.svg"}
                                          alt={item.product_name}
                                          fill
                                          className="object-cover"
                                        />
                                      </div>
                                    ))}
                                    {order.items.length > 3 && (
                                      <div className="w-8 h-8 rounded-lg bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                                        +{order.items.length - 3}
                                      </div>
                                    )}
                                  </div>
                                  <span className="text-sm text-muted-foreground">
                                    {order.items.reduce((acc, item) => acc + item.quantity, 0)} {locale === "ar" ? "قطعة" : "items"}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="font-semibold">
                                AED {order.total.toFixed(2)}
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline" className={cn("gap-1", getStatusColor(order.status))}>
                                  {getStatusIcon(order.status)}
                                  {locale === "ar" ? statusMap[order.status]?.ar : statusMap[order.status]?.en || order.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-end">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem asChild>
                                      <Link href={`/store/account/orders/${order.order_number}`}>
                                        <Eye className="h-4 w-4 me-2" />
                                        {locale === "ar" ? "عرض التفاصيل" : "View Details"}
                                      </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleReorder(order)}>
                                      <RotateCcw className="h-4 w-4 me-2" />
                                      {locale === "ar" ? "إعادة الطلب" : "Reorder"}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleDownloadInvoice(order.order_number)}>
                                      <FileText className="h-4 w-4 me-2" />
                                      {locale === "ar" ? "تحميل الفاتورة" : "Download Invoice"}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleNeedHelp(order.order_number)}>
                                      <HelpCircle className="h-4 w-4 me-2" />
                                      {locale === "ar" ? "المساعدة" : "Need Help"}
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={() => handleRequestService(order.id, order.order_number)}>
                                      <Wrench className="h-4 w-4 me-2" />
                                      {locale === "ar" ? "طلب خدمة" : "Request Service"}
                                    </DropdownMenuItem>
                                    {(order.status === "pending" || order.status === "processing") && (
                                      <>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem 
                                          className="text-destructive focus:text-destructive"
                                          onClick={() => {
                                            setCancellingOrder(order.order_number)
                                            setCancelDialogOpen(true)
                                          }}
                                        >
                                          <XCircle className="h-4 w-4 me-2" />
                                          {locale === "ar" ? "إلغاء الطلب" : "Cancel Order"}
                                        </DropdownMenuItem>
                                      </>
                                    )}
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Card>
                    
                    {/* Mobile Card View */}
                    <div className="md:hidden space-y-4">
                      {orders.map((order) => (
                        <Card key={order.order_number} className="overflow-hidden border-0 shadow-md">
                          <CardHeader className="bg-muted/50 pb-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">
                                  {locale === "ar" ? "رقم الطلب" : "Order"}
                                </p>
                                <Link 
                                  href={`/store/account/orders/${order.order_number}`}
                                  className="font-mono font-semibold text-primary"
                                >
                                  {order.order_number}
                                </Link>
                              </div>
                              <Badge variant="outline" className={cn("gap-1", getStatusColor(order.status))}>
                                {getStatusIcon(order.status)}
                                {locale === "ar" ? statusMap[order.status]?.ar : statusMap[order.status]?.en || order.status}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="p-4">
                            {/* Products Preview */}
                            <div className="flex gap-3 mb-4 overflow-x-auto pb-2">
                              {order.items.slice(0, 4).map((item) => (
                                <div 
                                  key={item.id}
                                  className="relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden bg-muted"
                                >
                                  <Image
                                    src={item.product_image || "/placeholder.svg"}
                                    alt={item.product_name}
                                    fill
                                    className="object-cover"
                                  />
                                  {item.quantity > 1 && (
                                    <span className="absolute -top-1 -end-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                                      {item.quantity}
                                    </span>
                                  )}
                                </div>
                              ))}
                              {order.items.length > 4 && (
                                <div className="w-16 h-16 flex-shrink-0 rounded-xl bg-muted flex items-center justify-center">
                                  <span className="text-sm font-medium text-muted-foreground">
                                    +{order.items.length - 4}
                                  </span>
                                </div>
                              )}
                            </div>
                            
                            {/* Order Info */}
                            <div className="flex items-center justify-between text-sm mb-4">
                              <span className="text-muted-foreground">
                                {new Date(order.created_at).toLocaleDateString(
                                  locale === "ar" ? "ar-AE" : "en-US",
                                  { year: "numeric", month: "short", day: "numeric" }
                                )}
                              </span>
                              <span className="font-bold text-lg">AED {order.total.toFixed(2)}</span>
                            </div>
                            
                            {/* Actions */}
                            <div className="flex gap-2">
                              <Button variant="outline" className="flex-1 bg-transparent" asChild>
                                <Link href={`/store/account/orders/${order.order_number}`}>
                                  <Eye className="h-4 w-4 me-2" />
                                  {locale === "ar" ? "التفاصيل" : "Details"}
                                </Link>
                              </Button>
                              <Button variant="secondary" className="flex-1" onClick={() => handleReorder(order)}>
                                <RotateCcw className="h-4 w-4 me-2" />
                                {locale === "ar" ? "إعادة الطلب" : "Reorder"}
                              </Button>
                            </div>
                            <div className="flex gap-2 mt-2">
                              <Button 
                                variant="outline" 
                                className="flex-1 bg-transparent" 
                                size="sm"
                                onClick={() => handleDownloadInvoice(order.order_number)}
                              >
                                <FileText className="h-4 w-4 me-2" />
                                {locale === "ar" ? "الفاتورة" : "Invoice"}
                              </Button>
                              <Button 
                                variant="outline" 
                                className="flex-1 bg-transparent" 
                                size="sm"
                                onClick={() => handleRequestService(order.id, order.order_number)}
                              >
                                <Wrench className="h-4 w-4 me-2" />
                                {locale === "ar" ? "طلب خدمة" : "Service"}
                              </Button>
                            </div>
                            {(order.status === "pending" || order.status === "processing") && (
                              <Button 
                                variant="destructive" 
                                className="w-full mt-2" 
                                size="sm"
                                onClick={() => {
                                  setCancellingOrder(order.order_number)
                                  setCancelDialogOpen(true)
                                }}
                              >
                                <XCircle className="h-4 w-4 me-2" />
                                {locale === "ar" ? "إلغاء الطلب" : "Cancel Order"}
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </>
                )}
              </div>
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
                ? `هل أنت متأكد من إلغاء الطلب ${cancellingOrder}؟ لا يمكن التراجع عن هذا الإجراء.`
                : `Are you sure you want to cancel order ${cancellingOrder}? This action cannot be undone.`
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={actionLoading !== null}>
              {locale === "ar" ? "لا، احتفظ بالطلب" : "No, Keep Order"}
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => cancellingOrder && handleCancelOrder(cancellingOrder)}
              disabled={actionLoading !== null}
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
    </>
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
