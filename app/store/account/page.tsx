"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { 
  Package, 
  Check, 
  X,
  Mail,
  Phone,
  Shield,
  ChevronRight,
  Calendar,
  User,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  Settings,
  Loader2
} from "lucide-react"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import { fetchMyOrders } from "@/lib/api"

export default function AccountPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const { user, isAuthenticated, authLoading, logout, orders, sendEmailOTP, sendPhoneOTP, updateProfile } = useStore()
  const isRTL = locale === "ar"
  
  const [isLoading, setIsLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [editForm, setEditForm] = useState({ name: "", phone: "" })
  const [message, setMessage] = useState({ type: "", text: "" })
  const [apiOrders, setApiOrders] = useState<any[]>([])

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/store/auth/login?redirect=/store/account")
    }
  }, [authLoading, isAuthenticated, router])
  
  // Fetch orders from API for this user
  useEffect(() => {
    if (authLoading || !isAuthenticated) return
    fetchMyOrders().then(result => {
      if (result.success && Array.isArray(result.data)) {
        setApiOrders(result.data)
      }
    }).catch(() => {})
  }, [authLoading, isAuthenticated])
  
  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
  if (!isAuthenticated || !user) return null
  
  const handleLogout = () => {
    logout()
    router.push("/store/products")
  }
  
  const handleSendEmailVerification = async () => {
    setIsLoading(true)
    const result = await sendEmailOTP(user.email)
    setIsLoading(false)
    setMessage({ 
      type: result.success ? "success" : "error", 
      text: result.message 
    })
  }
  
  const handleSendPhoneVerification = async () => {
    setIsLoading(true)
    const result = await sendPhoneOTP(user.phone)
    setIsLoading(false)
    setMessage({ 
      type: result.success ? "success" : "error", 
      text: result.message 
    })
  }
  
  const recentOrders = apiOrders.length > 0 ? apiOrders.slice(0, 3) : orders.slice(0, 3)
  
  const menuItems = [
    { icon: User, label: locale === "ar" ? "الملف الشخصي" : "Profile", href: "/store/account", active: true },
    { icon: Package, label: t("store.myOrders"), href: "/store/account/orders", badge: apiOrders.length || orders.length },
    { icon: Heart, label: locale === "ar" ? "المفضلة" : "Wishlist", href: "/store/account/wishlist" },
    { icon: MapPin, label: locale === "ar" ? "العناوين" : "Addresses", href: "/store/account/addresses" },
    { icon: CreditCard, label: locale === "ar" ? "طرق الدفع" : "Payment Methods", href: "/store/account/payments" },
    { icon: Bell, label: locale === "ar" ? "الإشعارات" : "Notifications", href: "/store/account/notifications" },
    { icon: Settings, label: locale === "ar" ? "الإعدادات" : "Settings", href: "/store/account/settings" },
  ]
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }
  
  return (
    <>
      <PageHeader
        title={t("store.myAccount")}
        subtitle={locale === "ar" 
          ? `مرحباً ${user.name}`
          : `Welcome back, ${user.name}`
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount") },
        ]}
        variant="gradient"
      />

      <div className="py-8 lg:py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <AccountSidebar />
            </div>
            
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Verification Status */}
              <Card className="border-0 shadow-lg overflow-hidden">
                <CardHeader className="bg-muted/50">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Shield className="h-5 w-5" />
                    {locale === "ar" ? "حالة التحقق" : "Verification Status"}
                  </CardTitle>
                  <CardDescription>
                    {locale === "ar" 
                      ? "قم بتأكيد بريدك الإلكتروني ورقم هاتفك لتأمين حسابك"
                      : "Verify your email and phone to secure your account"
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Email Verification */}
                    <div className={cn(
                      "flex items-center justify-between p-4 rounded-xl border",
                      user.emailVerified ? "bg-green-500/5 border-green-500/20" : "bg-muted/50"
                    )}>
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          user.emailVerified ? "bg-green-500/10" : "bg-muted"
                        )}>
                          <Mail className={cn(
                            "h-5 w-5",
                            user.emailVerified ? "text-green-600" : "text-muted-foreground"
                          )} />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{t("store.email")}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      {user.emailVerified ? (
                        <Badge className="bg-green-500 hover:bg-green-500">
                          <Check className="h-3 w-3 me-1" />
                          {t("store.verified")}
                        </Badge>
                      ) : (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={handleSendEmailVerification} 
                          disabled={isLoading}
                          className="bg-transparent"
                        >
                          {t("store.verifyEmail")}
                        </Button>
                      )}
                    </div>
                    
                    {/* Phone Verification */}
                    <div className={cn(
                      "flex items-center justify-between p-4 rounded-xl border",
                      user.phoneVerified ? "bg-green-500/5 border-green-500/20" : "bg-muted/50"
                    )}>
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          user.phoneVerified ? "bg-green-500/10" : "bg-muted"
                        )}>
                          <Phone className={cn(
                            "h-5 w-5",
                            user.phoneVerified ? "text-green-600" : "text-muted-foreground"
                          )} />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{t("store.phone")}</p>
                          <p className="text-xs text-muted-foreground" dir="ltr">
                            {user.phone}
                          </p>
                        </div>
                      </div>
                      {user.phoneVerified ? (
                        <Badge className="bg-green-500 hover:bg-green-500">
                          <Check className="h-3 w-3 me-1" />
                          {t("store.verified")}
                        </Badge>
                      ) : (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={handleSendPhoneVerification} 
                          disabled={isLoading}
                          className="bg-transparent"
                        >
                          {t("store.verifyPhone")}
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  {message.text && (
                    <p className={cn(
                      "text-sm mt-4 flex items-center gap-1",
                      message.type === "success" ? "text-green-600" : "text-destructive"
                    )}>
                      {message.type === "success" ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                      {message.text}
                    </p>
                  )}
                </CardContent>
              </Card>
              
              {/* Personal Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{t("store.personalInfo")}</CardTitle>
                      <CardDescription>
                        {locale === "ar" ? "معلومات حسابك الشخصية" : "Your personal account information"}
                      </CardDescription>
                    </div>
                    {!isEditing ? (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="bg-transparent"
                        onClick={() => {
                          setEditForm({ name: user.name, phone: user.phone || "" })
                          setIsEditing(true)
                        }}
                      >
                        {locale === "ar" ? "تعديل" : "Edit"}
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          disabled={isSaving}
                          onClick={async () => {
                            setIsSaving(true)
                            const result = await updateProfile({ name: editForm.name, phone: editForm.phone })
                            setIsSaving(false)
                            if (result.success) {
                              setIsEditing(false)
                              setMessage({ type: "success", text: locale === "ar" ? "تم تحديث المعلومات بنجاح" : "Profile updated successfully" })
                            } else {
                              setMessage({ type: "error", text: result.message })
                            }
                          }}
                        >
                          {isSaving ? (
                            <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          ) : (locale === "ar" ? "حفظ" : "Save")}
                        </Button>
                        <Button variant="outline" size="sm" className="bg-transparent" onClick={() => setIsEditing(false)}>
                          {locale === "ar" ? "إلغاء" : "Cancel"}
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-muted-foreground text-xs uppercase tracking-wide">
                        {t("store.fullName")}
                      </Label>
                      {isEditing ? (
                        <Input 
                          value={editForm.name} 
                          onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))} 
                        />
                      ) : (
                        <Input value={user.name} readOnly className="bg-muted/50 border-0" />
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground text-xs uppercase tracking-wide">
                        {t("store.email")}
                      </Label>
                      <Input value={user.email} readOnly className="bg-muted/50 border-0" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground text-xs uppercase tracking-wide">
                        {t("store.phone")}
                      </Label>
                      {isEditing ? (
                        <Input 
                          value={editForm.phone} 
                          onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))} 
                          dir="ltr"
                        />
                      ) : (
                        <Input value={user.phone || ""} readOnly className="bg-muted/50 border-0" dir="ltr" />
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground text-xs uppercase tracking-wide">
                        {locale === "ar" ? "تاريخ التسجيل" : "Member Since"}
                      </Label>
                      <div className="flex items-center gap-2 h-10 px-3 bg-muted/50 rounded-md">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {new Date(user.created_at).toLocaleDateString(
                            locale === "ar" ? "ar-AE" : "en-US",
                            { year: "numeric", month: "long", day: "numeric" }
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Recent Orders */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">
                        {locale === "ar" ? "الطلبات الأخيرة" : "Recent Orders"}
                      </CardTitle>
                      <CardDescription>
                        {locale === "ar" ? "آخر طلباتك" : "Your most recent orders"}
                      </CardDescription>
                    </div>
                    {recentOrders.length >= 3 && (
                      <Button variant="outline" size="sm" asChild className="bg-transparent">
                        <Link href="/store/account/orders">
                          {locale === "ar" ? "عرض الكل" : "View All"}
                          <ChevronRight className={cn("h-4 w-4 ms-1", isRTL && "rotate-180")} />
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {recentOrders.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                        <Package className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <p className="text-muted-foreground mb-4">{t("store.noOrders")}</p>
                      <Button asChild>
                        <Link href="/store/products">{t("store.startShopping")}</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {recentOrders.map((order: any) => {
                        // Support both API and local order formats
                        const orderId = order.order_number || order.id
                        const orderDate = order.created_at || order.createdAt
                        const orderTotal = typeof order.total === 'number' ? order.total : parseFloat(order.total || '0')
                        const itemsCount = order.items_count || order.items?.length || 0
                        const orderLink = order.order_number ? `/store/account/orders/${order.id}` : `/store/account/orders/${order.id}`
                        return (
                        <Link 
                          key={orderId} 
                          href={orderLink}
                          className="flex items-center justify-between p-4 rounded-xl border hover:bg-muted/50 transition-colors group"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Package className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium font-mono text-sm">{orderId}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(orderDate).toLocaleDateString(
                                  locale === "ar" ? "ar-AE" : "en-US",
                                  { month: "short", day: "numeric", year: "numeric" }
                                )}
                                {" | "}
                                {itemsCount} {locale === "ar" ? "منتج" : "items"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-end">
                              <p className="font-semibold">AED {orderTotal.toFixed(2)}</p>
                              <Badge variant="outline" className={cn(
                                "text-xs",
                                order.status === "delivered" && "text-green-600 border-green-600",
                                order.status === "shipped" && "text-blue-600 border-blue-600",
                                order.status === "processing" && "text-amber-600 border-amber-600",
                                order.status === "cancelled" && "text-red-600 border-red-600"
                              )}>
                                {order.status}
                              </Badge>
                            </div>
                            <ChevronRight className={cn(
                              "h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors",
                              isRTL && "rotate-180"
                            )} />
                          </div>
                        </Link>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
