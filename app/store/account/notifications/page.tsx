"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import { cn } from "@/lib/utils"
import { 
  Bell, 
  Package, 
  Tag, 
  Megaphone,
  Truck,
  CreditCard,
  Check,
  Trash2,
  Clock
} from "lucide-react"

interface Notification {
  id: string
  type: "order" | "promo" | "delivery" | "payment"
  title: string
  titleAr: string
  message: string
  messageAr: string
  time: string
  read: boolean
}

export default function NotificationsPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const { user, authLoading } = useStore()
  
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "delivery",
      title: "Order Delivered",
      titleAr: "تم تسليم الطلب",
      message: "Your order #ORD-2024-001 has been delivered successfully.",
      messageAr: "تم تسليم طلبك #ORD-2024-001 بنجاح.",
      time: "2 hours ago",
      read: false
    },
    {
      id: "2",
      type: "promo",
      title: "Flash Sale - 30% Off!",
      titleAr: "تخفيضات سريعة - 30% خصم!",
      message: "Don't miss our flash sale on security cameras. Limited time offer!",
      messageAr: "لا تفوت تخفيضاتنا على كاميرات المراقبة. عرض لفترة محدودة!",
      time: "1 day ago",
      read: false
    },
    {
      id: "3",
      type: "order",
      title: "Order Confirmed",
      titleAr: "تم تأكيد الطلب",
      message: "Your order #ORD-2024-002 has been confirmed and is being processed.",
      messageAr: "تم تأكيد طلبك #ORD-2024-002 وجاري معالجته.",
      time: "2 days ago",
      read: true
    },
    {
      id: "4",
      type: "payment",
      title: "Payment Received",
      titleAr: "تم استلام الدفعة",
      message: "Payment of AED 1,250 for order #ORD-2024-001 was successful.",
      messageAr: "تم استلام دفعة بقيمة 1,250 درهم للطلب #ORD-2024-001 بنجاح.",
      time: "3 days ago",
      read: true
    }
  ])
  
  const [preferences, setPreferences] = useState({
    orderUpdates: true,
    promotions: true,
    deliveryUpdates: true,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true
  })
  
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/store/auth/login?redirect=/store/account/notifications")
    }
  }, [authLoading, user, router])
  
  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
  if (!user) return null
  
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "order":
        return <Package className="h-5 w-5 text-primary" />
      case "promo":
        return <Tag className="h-5 w-5 text-accent" />
      case "delivery":
        return <Truck className="h-5 w-5 text-green-600" />
      case "payment":
        return <CreditCard className="h-5 w-5 text-blue-600" />
      default:
        return <Bell className="h-5 w-5 text-muted-foreground" />
    }
  }
  
  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }
  
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }
  
  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }
  
  const unreadCount = notifications.filter(n => !n.read).length
  
  return (
    <>
      <PageHeader
        title={locale === "ar" ? "الإشعارات" : "Notifications"}
        subtitle={locale === "ar" 
          ? `لديك ${unreadCount} إشعار غير مقروء`
          : `You have ${unreadCount} unread notifications`
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: locale === "ar" ? "الإشعارات" : "Notifications" },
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
              <div className="lg:col-span-3 space-y-6">
                {/* Notifications List */}
                <Card className="border-0 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "الإشعارات الأخيرة" : "Recent Notifications"}
                      {unreadCount > 0 && (
                        <Badge variant="destructive" className="ms-2">
                          {unreadCount}
                        </Badge>
                      )}
                    </CardTitle>
                    {unreadCount > 0 && (
                      <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                        <Check className="h-4 w-4 me-2" />
                        {locale === "ar" ? "تحديد الكل كمقروء" : "Mark all as read"}
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent>
                    {notifications.length === 0 ? (
                      <div className="text-center py-12">
                        <Bell className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">
                          {locale === "ar" ? "لا توجد إشعارات" : "No notifications"}
                        </h3>
                        <p className="text-muted-foreground">
                          {locale === "ar" 
                            ? "ستظهر هنا إشعاراتك الجديدة"
                            : "Your new notifications will appear here"
                          }
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={cn(
                              "flex gap-4 p-4 rounded-xl transition-colors cursor-pointer",
                              notification.read 
                                ? "bg-muted/30" 
                                : "bg-primary/5 border border-primary/20"
                            )}
                            onClick={() => markAsRead(notification.id)}
                          >
                            <div className="shrink-0 mt-0.5">
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className={cn(
                                  "text-sm",
                                  !notification.read && "font-semibold"
                                )}>
                                  {locale === "ar" ? notification.titleAr : notification.title}
                                </h4>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 shrink-0"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    deleteNotification(notification.id)
                                  }}
                                >
                                  <Trash2 className="h-3 w-3 text-muted-foreground" />
                                </Button>
                              </div>
                              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                {locale === "ar" ? notification.messageAr : notification.message}
                              </p>
                              <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {notification.time}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                {/* Notification Preferences */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Megaphone className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "تفضيلات الإشعارات" : "Notification Preferences"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Notification Types */}
                    <div>
                      <h4 className="font-medium mb-4">
                        {locale === "ar" ? "أنواع الإشعارات" : "Notification Types"}
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>{locale === "ar" ? "تحديثات الطلبات" : "Order Updates"}</Label>
                            <p className="text-sm text-muted-foreground">
                              {locale === "ar" 
                                ? "إشعارات حول حالة طلباتك"
                                : "Notifications about your order status"
                              }
                            </p>
                          </div>
                          <Switch
                            checked={preferences.orderUpdates}
                            onCheckedChange={(checked) => 
                              setPreferences(prev => ({ ...prev, orderUpdates: checked }))
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>{locale === "ar" ? "العروض والتخفيضات" : "Promotions & Offers"}</Label>
                            <p className="text-sm text-muted-foreground">
                              {locale === "ar" 
                                ? "كن أول من يعلم بالعروض الجديدة"
                                : "Be the first to know about new deals"
                              }
                            </p>
                          </div>
                          <Switch
                            checked={preferences.promotions}
                            onCheckedChange={(checked) => 
                              setPreferences(prev => ({ ...prev, promotions: checked }))
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>{locale === "ar" ? "تحديثات التوصيل" : "Delivery Updates"}</Label>
                            <p className="text-sm text-muted-foreground">
                              {locale === "ar" 
                                ? "إشعارات حول شحن وتوصيل طلباتك"
                                : "Notifications about shipping and delivery"
                              }
                            </p>
                          </div>
                          <Switch
                            checked={preferences.deliveryUpdates}
                            onCheckedChange={(checked) => 
                              setPreferences(prev => ({ ...prev, deliveryUpdates: checked }))
                            }
                          />
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    {/* Notification Channels */}
                    <div>
                      <h4 className="font-medium mb-4">
                        {locale === "ar" ? "قنوات الإشعارات" : "Notification Channels"}
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>{locale === "ar" ? "البريد الإلكتروني" : "Email Notifications"}</Label>
                            <p className="text-sm text-muted-foreground">
                              {locale === "ar" 
                                ? "استلام الإشعارات عبر البريد الإلكتروني"
                                : "Receive notifications via email"
                              }
                            </p>
                          </div>
                          <Switch
                            checked={preferences.emailNotifications}
                            onCheckedChange={(checked) => 
                              setPreferences(prev => ({ ...prev, emailNotifications: checked }))
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>{locale === "ar" ? "الرسائل النصية" : "SMS Notifications"}</Label>
                            <p className="text-sm text-muted-foreground">
                              {locale === "ar" 
                                ? "استلام الإشعارات عبر الرسائل النصية"
                                : "Receive notifications via SMS"
                              }
                            </p>
                          </div>
                          <Switch
                            checked={preferences.smsNotifications}
                            onCheckedChange={(checked) => 
                              setPreferences(prev => ({ ...prev, smsNotifications: checked }))
                            }
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>{locale === "ar" ? "إشعارات المتصفح" : "Push Notifications"}</Label>
                            <p className="text-sm text-muted-foreground">
                              {locale === "ar" 
                                ? "استلام إشعارات فورية في المتصفح"
                                : "Receive instant browser notifications"
                              }
                            </p>
                          </div>
                          <Switch
                            checked={preferences.pushNotifications}
                            onCheckedChange={(checked) => 
                              setPreferences(prev => ({ ...prev, pushNotifications: checked }))
                            }
                          />
                        </div>
                      </div>
                    </div>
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
