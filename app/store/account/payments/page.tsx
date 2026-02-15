"use client"

import React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import { 
  CreditCard, 
  Plus, 
  Trash2, 
  Check,
  Shield
} from "lucide-react"

interface PaymentMethod {
  id: string
  type: "visa" | "mastercard" | "amex"
  lastFour: string
  holderName: string
  expiryMonth: string
  expiryYear: string
  isDefault: boolean
}

export default function PaymentMethodsPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const { user, authLoading } = useStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      type: "visa",
      lastFour: "4242",
      holderName: user?.name || "AHMED ALI",
      expiryMonth: "12",
      expiryYear: "2027",
      isDefault: true
    },
    {
      id: "2",
      type: "mastercard",
      lastFour: "8888",
      holderName: user?.name || "AHMED ALI",
      expiryMonth: "06",
      expiryYear: "2026",
      isDefault: false
    }
  ])
  
  const [formData, setFormData] = useState({
    cardNumber: "",
    holderName: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: ""
  })
  
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/store/auth/login?redirect=/store/account/payments")
    }
  }, [authLoading, user, router])

  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
  if (!user) return null
  
  const getCardType = (number: string): "visa" | "mastercard" | "amex" => {
    if (number.startsWith("4")) return "visa"
    if (number.startsWith("5")) return "mastercard"
    if (number.startsWith("3")) return "amex"
    return "visa"
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newCard: PaymentMethod = {
      id: Date.now().toString(),
      type: getCardType(formData.cardNumber),
      lastFour: formData.cardNumber.slice(-4),
      holderName: formData.holderName.toUpperCase(),
      expiryMonth: formData.expiryMonth,
      expiryYear: formData.expiryYear,
      isDefault: paymentMethods.length === 0
    }
    setPaymentMethods(prev => [...prev, newCard])
    setIsDialogOpen(false)
    setFormData({
      cardNumber: "",
      holderName: "",
      expiryMonth: "",
      expiryYear: "",
      cvv: ""
    })
  }
  
  const handleDelete = (id: string) => {
    setPaymentMethods(prev => prev.filter(card => card.id !== id))
  }
  
  const setAsDefault = (id: string) => {
    setPaymentMethods(prev => prev.map(card => ({
      ...card,
      isDefault: card.id === id
    })))
  }
  
  const getCardIcon = (type: string) => {
    switch (type) {
      case "visa":
        return (
          <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
            VISA
          </div>
        )
      case "mastercard":
        return (
          <div className="w-12 h-8 bg-gradient-to-r from-red-500 to-yellow-500 rounded flex items-center justify-center">
            <div className="flex">
              <div className="w-3 h-3 bg-red-600 rounded-full opacity-80" />
              <div className="w-3 h-3 bg-yellow-500 rounded-full -ms-1.5 opacity-80" />
            </div>
          </div>
        )
      case "amex":
        return (
          <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center text-white text-[8px] font-bold">
            AMEX
          </div>
        )
      default:
        return <CreditCard className="h-8 w-8 text-muted-foreground" />
    }
  }
  
  return (
    <>
      <PageHeader
        title={locale === "ar" ? "طرق الدفع" : "Payment Methods"}
        subtitle={locale === "ar" 
          ? "إدارة بطاقات الدفع المحفوظة"
          : "Manage your saved payment cards"
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: locale === "ar" ? "طرق الدفع" : "Payment Methods" },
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
                <Card className="border-0 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "بطاقات الدفع" : "Saved Cards"}
                    </CardTitle>
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="h-4 w-4 me-2" />
                          {locale === "ar" ? "إضافة بطاقة" : "Add Card"}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>
                            {locale === "ar" ? "إضافة بطاقة جديدة" : "Add New Card"}
                          </DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="space-y-2">
                            <Label>{locale === "ar" ? "رقم البطاقة" : "Card Number"}</Label>
                            <Input
                              value={formData.cardNumber}
                              onChange={(e) => setFormData(prev => ({ 
                                ...prev, 
                                cardNumber: e.target.value.replace(/\D/g, "").slice(0, 16) 
                              }))}
                              placeholder="4242 4242 4242 4242"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>{locale === "ar" ? "اسم حامل البطاقة" : "Cardholder Name"}</Label>
                            <Input
                              value={formData.holderName}
                              onChange={(e) => setFormData(prev => ({ ...prev, holderName: e.target.value }))}
                              placeholder="AHMED ALI"
                              required
                            />
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label>{locale === "ar" ? "الشهر" : "Month"}</Label>
                              <Input
                                value={formData.expiryMonth}
                                onChange={(e) => setFormData(prev => ({ 
                                  ...prev, 
                                  expiryMonth: e.target.value.replace(/\D/g, "").slice(0, 2) 
                                }))}
                                placeholder="MM"
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>{locale === "ar" ? "السنة" : "Year"}</Label>
                              <Input
                                value={formData.expiryYear}
                                onChange={(e) => setFormData(prev => ({ 
                                  ...prev, 
                                  expiryYear: e.target.value.replace(/\D/g, "").slice(0, 4) 
                                }))}
                                placeholder="YYYY"
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>CVV</Label>
                              <Input
                                type="password"
                                value={formData.cvv}
                                onChange={(e) => setFormData(prev => ({ 
                                  ...prev, 
                                  cvv: e.target.value.replace(/\D/g, "").slice(0, 4) 
                                }))}
                                placeholder="***"
                                required
                              />
                            </div>
                          </div>
                          <div className="flex items-center gap-2 p-3 bg-muted rounded-lg text-sm">
                            <Shield className="h-4 w-4 text-green-600" />
                            <span className="text-muted-foreground">
                              {locale === "ar" 
                                ? "بياناتك محمية ومشفرة"
                                : "Your data is secure and encrypted"
                              }
                            </span>
                          </div>
                          <Button type="submit" className="w-full">
                            {locale === "ar" ? "حفظ البطاقة" : "Save Card"}
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </CardHeader>
                  <CardContent>
                    {paymentMethods.length === 0 ? (
                      <div className="text-center py-12">
                        <CreditCard className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">
                          {locale === "ar" ? "لا توجد بطاقات محفوظة" : "No saved cards"}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {locale === "ar" 
                            ? "أضف بطاقة دفع لتسريع عملية الشراء"
                            : "Add a payment card for faster checkout"
                          }
                        </p>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-4">
                        {paymentMethods.map((card) => (
                          <div
                            key={card.id}
                            className="border rounded-xl p-4 relative hover:border-primary/50 transition-colors bg-gradient-to-br from-background to-muted/50"
                          >
                            <div className="flex items-start justify-between mb-4">
                              {getCardIcon(card.type)}
                              {card.isDefault && (
                                <Badge variant="secondary" className="text-xs">
                                  {locale === "ar" ? "افتراضي" : "Default"}
                                </Badge>
                              )}
                            </div>
                            <div className="space-y-2">
                              <p className="font-mono text-lg tracking-wider">
                                •••• •••• •••• {card.lastFour}
                              </p>
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">{card.holderName}</span>
                                <span className="text-muted-foreground">{card.expiryMonth}/{card.expiryYear}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(card.id)}
                                className="text-destructive hover:text-destructive bg-transparent"
                              >
                                <Trash2 className="h-3 w-3 me-1" />
                                {locale === "ar" ? "حذف" : "Remove"}
                              </Button>
                              {!card.isDefault && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setAsDefault(card.id)}
                                >
                                  <Check className="h-3 w-3 me-1" />
                                  {locale === "ar" ? "تعيين كافتراضي" : "Set as default"}
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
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
