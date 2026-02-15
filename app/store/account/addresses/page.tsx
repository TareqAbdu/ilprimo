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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import { 
  MapPin, 
  Plus, 
  Pencil, 
  Trash2, 
  Home,
  Building,
  Check
} from "lucide-react"

interface Address {
  id: string
  label: string
  fullName: string
  phone: string
  address: string
  city: string
  emirate: string
  isDefault: boolean
  type: "home" | "office"
}

const emirates = [
  "Dubai",
  "Abu Dhabi", 
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain"
]

export default function AddressesPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const { user, authLoading, updateProfile } = useStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [saving, setSaving] = useState(false)
  
  // Load addresses from user profile
  const [addresses, setAddresses] = useState<Address[]>(() => {
    if (!user?.addresses || user.addresses.length === 0) return []
    return user.addresses.map((addr, idx) => ({
      id: addr.id || String(idx),
      label: addr.label || (locale === "ar" ? "عنوان" : "Address"),
      fullName: addr.fullName || user.name,
      phone: addr.phone || user.phone || "",
      address: addr.address,
      city: addr.city,
      emirate: addr.emirate,
      isDefault: addr.isDefault || idx === 0,
      type: (addr.type || "home") as "home" | "office",
    }))
  })
  
  const [formData, setFormData] = useState({
    label: "",
    fullName: "",
    phone: "",
    address: "",
    city: "",
    emirate: "",
    type: "home" as "home" | "office"
  })

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/store/auth/login?redirect=/store/account/addresses")
    }
  }, [authLoading, user, router])
  
  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
  if (!user) return null

  // Persist addresses to backend
  const saveAddresses = async (newAddresses: Address[]) => {
    setSaving(true)
    const apiAddresses = newAddresses.map(addr => ({
      id: addr.id,
      label: addr.label,
      fullName: addr.fullName,
      phone: addr.phone,
      address: addr.address,
      city: addr.city,
      emirate: addr.emirate,
      country: "UAE",
      type: addr.type,
      isDefault: addr.isDefault,
    }))
    await updateProfile({ addresses: apiAddresses })
    setSaving(false)
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    let newAddresses: Address[]
    if (editingAddress) {
      newAddresses = addresses.map(addr => 
        addr.id === editingAddress.id 
          ? { ...formData, id: addr.id, isDefault: addr.isDefault }
          : addr
      )
    } else {
      newAddresses = [...addresses, {
        ...formData,
        id: Date.now().toString(),
        isDefault: addresses.length === 0
      }]
    }
    setAddresses(newAddresses)
    await saveAddresses(newAddresses)
    setIsDialogOpen(false)
    setEditingAddress(null)
    setFormData({
      label: "",
      fullName: "",
      phone: "",
      address: "",
      city: "",
      emirate: "",
      type: "home"
    })
  }
  
  const handleEdit = (address: Address) => {
    setEditingAddress(address)
    setFormData({
      label: address.label,
      fullName: address.fullName,
      phone: address.phone,
      address: address.address,
      city: address.city,
      emirate: address.emirate,
      type: address.type
    })
    setIsDialogOpen(true)
  }
  
  const handleDelete = async (id: string) => {
    const newAddresses = addresses.filter(addr => addr.id !== id)
    setAddresses(newAddresses)
    await saveAddresses(newAddresses)
  }
  
  const setAsDefault = async (id: string) => {
    const newAddresses = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    }))
    setAddresses(newAddresses)
    await saveAddresses(newAddresses)
  }
  
  return (
    <>
      <PageHeader
        title={locale === "ar" ? "عناويني" : "My Addresses"}
        subtitle={locale === "ar" 
          ? "إدارة عناوين الشحن والتوصيل"
          : "Manage your shipping and delivery addresses"
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: locale === "ar" ? "العناوين" : "Addresses" },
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
                      <MapPin className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "عناوين التوصيل" : "Delivery Addresses"}
                    </CardTitle>
                    <Dialog open={isDialogOpen} onOpenChange={(open) => {
                      setIsDialogOpen(open)
                      if (!open) {
                        setEditingAddress(null)
                        setFormData({
                          label: "",
                          fullName: "",
                          phone: "",
                          address: "",
                          city: "",
                          emirate: "",
                          type: "home"
                        })
                      }
                    }}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="h-4 w-4 me-2" />
                          {locale === "ar" ? "إضافة عنوان" : "Add Address"}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>
                            {editingAddress 
                              ? (locale === "ar" ? "تعديل العنوان" : "Edit Address")
                              : (locale === "ar" ? "إضافة عنوان جديد" : "Add New Address")
                            }
                          </DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>{locale === "ar" ? "اسم العنوان" : "Address Label"}</Label>
                              <Input
                                value={formData.label}
                                onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
                                placeholder={locale === "ar" ? "مثال: المنزل" : "e.g., Home"}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>{locale === "ar" ? "النوع" : "Type"}</Label>
                              <Select
                                value={formData.type}
                                onValueChange={(value: "home" | "office") => setFormData(prev => ({ ...prev, type: value }))}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="home">
                                    {locale === "ar" ? "منزل" : "Home"}
                                  </SelectItem>
                                  <SelectItem value="office">
                                    {locale === "ar" ? "مكتب" : "Office"}
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>{t("store.fullName")}</Label>
                            <Input
                              value={formData.fullName}
                              onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>{t("store.phone")}</Label>
                            <Input
                              value={formData.phone}
                              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>{t("store.address")}</Label>
                            <Input
                              value={formData.address}
                              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                              placeholder={locale === "ar" ? "العنوان التفصيلي" : "Street address, building, etc."}
                              required
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>{t("store.city")}</Label>
                              <Input
                                value={formData.city}
                                onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>{t("store.emirate")}</Label>
                              <Select
                                value={formData.emirate}
                                onValueChange={(value) => setFormData(prev => ({ ...prev, emirate: value }))}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder={locale === "ar" ? "اختر الإمارة" : "Select"} />
                                </SelectTrigger>
                                <SelectContent>
                                  {emirates.map((emirate) => (
                                    <SelectItem key={emirate} value={emirate}>
                                      {emirate}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <Button type="submit" className="w-full">
                            {editingAddress 
                              ? (locale === "ar" ? "حفظ التغييرات" : "Save Changes")
                              : (locale === "ar" ? "إضافة العنوان" : "Add Address")
                            }
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </CardHeader>
                  <CardContent>
                    {addresses.length === 0 ? (
                      <div className="text-center py-12">
                        <MapPin className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">
                          {locale === "ar" ? "لا توجد عناوين" : "No addresses yet"}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {locale === "ar" 
                            ? "أضف عنوان التوصيل الخاص بك"
                            : "Add your delivery address to get started"
                          }
                        </p>
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-4">
                        {addresses.map((address) => (
                          <div
                            key={address.id}
                            className="border rounded-xl p-4 relative hover:border-primary/50 transition-colors"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-2">
                                {address.type === "home" ? (
                                  <Home className="h-4 w-4 text-primary" />
                                ) : (
                                  <Building className="h-4 w-4 text-primary" />
                                )}
                                <span className="font-semibold">{address.label}</span>
                              </div>
                              {address.isDefault && (
                                <Badge variant="secondary" className="text-xs">
                                  {locale === "ar" ? "افتراضي" : "Default"}
                                </Badge>
                              )}
                            </div>
                            <div className="space-y-1 text-sm text-muted-foreground">
                              <p className="font-medium text-foreground">{address.fullName}</p>
                              <p>{address.phone}</p>
                              <p>{address.address}</p>
                              <p>{address.city}, {address.emirate}</p>
                            </div>
                            <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEdit(address)}
                                className="bg-transparent"
                              >
                                <Pencil className="h-3 w-3 me-1" />
                                {locale === "ar" ? "تعديل" : "Edit"}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(address.id)}
                                className="text-destructive hover:text-destructive bg-transparent"
                              >
                                <Trash2 className="h-3 w-3 me-1" />
                                {locale === "ar" ? "حذف" : "Delete"}
                              </Button>
                              {!address.isDefault && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setAsDefault(address.id)}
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
