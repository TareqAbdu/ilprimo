"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { 
  User, 
  Package, 
  Settings, 
  LogOut, 
  Check, 
  ChevronRight,
  MapPin,
  Heart,
  Bell,
  CreditCard,
  Ticket
} from "lucide-react"

export function AccountSidebar() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const pathname = usePathname()
  const { user, logout, orders } = useStore()
  const isRTL = locale === "ar"
  
  if (!user) return null
  
  const handleLogout = () => {
    logout()
    router.push("/store/products")
  }
  
  const menuItems = [
    { icon: User, label: locale === "ar" ? "الملف الشخصي" : "Profile", href: "/store/account" },
    { icon: Package, label: t("store.myOrders"), href: "/store/account/orders", badge: orders.length },
    { icon: Heart, label: locale === "ar" ? "المفضلة" : "Wishlist", href: "/store/account/wishlist" },
    { icon: MapPin, label: locale === "ar" ? "العناوين" : "Addresses", href: "/store/account/addresses" },
    { icon: CreditCard, label: locale === "ar" ? "طرق الدفع" : "Payment Methods", href: "/store/account/payments" },
    { icon: Bell, label: locale === "ar" ? "الإشعارات" : "Notifications", href: "/store/account/notifications" },
    { icon: Ticket, label: locale === "ar" ? "تذاكر الدعم" : "Support Tickets", href: "/store/account/tickets" },
    { icon: Settings, label: locale === "ar" ? "الإعدادات" : "Settings", href: "/store/account/settings" },
  ]
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }
  
  const isActive = (href: string) => {
    if (href === "/store/account") {
      return pathname === href
    }
    return pathname.startsWith(href)
  }
  
  return (
    <Card className="border-0 shadow-lg sticky top-24">
      <CardContent className="p-6">
        {/* User Avatar & Info */}
        <div className="text-center mb-6">
          <Avatar className="w-24 h-24 mx-auto mb-4 text-2xl">
            <AvatarFallback className="bg-primary text-primary-foreground">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <h2 className="font-semibold text-lg">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            {user.emailVerified && (
              <Badge variant="outline" className="text-green-600 border-green-600 text-xs">
                <Check className="h-3 w-3 me-1" />
                {locale === "ar" ? "موثق" : "Verified"}
              </Badge>
            )}
          </div>
        </div>
        
        <Separator className="mb-4" />
        
        {/* Navigation */}
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                isActive(item.href)
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted"
              )}
            >
              <item.icon className="h-4 w-4" />
              <span className="flex-1 text-sm">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <Badge variant={isActive(item.href) ? "secondary" : "outline"} className="text-xs">
                  {item.badge}
                </Badge>
              )}
              <ChevronRight className={cn("h-4 w-4 opacity-50", isRTL && "rotate-180")} />
            </Link>
          ))}
          
          <Separator className="my-2" />
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-destructive/10 text-destructive transition-colors w-full"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">{t("store.logout")}</span>
          </button>
        </nav>
      </CardContent>
    </Card>
  )
}
