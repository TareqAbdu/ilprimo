"use client"

import React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import { 
  Settings, 
  Lock, 
  Globe, 
  Eye,
  EyeOff,
  Shield,
  Trash2,
  Download,
  Moon,
  Sun
} from "lucide-react"

export default function SettingsPage() {
  const { locale, setLocale, t } = useI18n()
  const router = useRouter()
  const { user, authLoading, logout } = useStore()
  
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  })
  
  const [settings, setSettings] = useState({
    language: locale,
    currency: "AED",
    theme: "light",
    twoFactorAuth: false
  })
  
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/store/auth/login?redirect=/store/account/settings")
    }
  }, [authLoading, user, router])

  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
  if (!user) return null
  
  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would call an API
    alert(locale === "ar" ? "تم تغيير كلمة المرور بنجاح" : "Password changed successfully")
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    })
  }
  
  const handleDeleteAccount = () => {
    logout()
    router.push("/store")
  }
  
  return (
    <>
      <PageHeader
        title={locale === "ar" ? "الإعدادات" : "Settings"}
        subtitle={locale === "ar" 
          ? "إدارة إعدادات حسابك وتفضيلاتك"
          : "Manage your account settings and preferences"
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: locale === "ar" ? "الإعدادات" : "Settings" },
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
                {/* Language & Region */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "اللغة والمنطقة" : "Language & Region"}
                    </CardTitle>
                    <CardDescription>
                      {locale === "ar" 
                        ? "تخصيص إعدادات اللغة والعملة"
                        : "Customize your language and currency settings"
                      }
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>{locale === "ar" ? "اللغة" : "Language"}</Label>
                        <Select
                          value={settings.language}
                          onValueChange={(value: "en" | "ar") => {
                            setSettings(prev => ({ ...prev, language: value }))
                            setLocale(value)
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="ar">العربية</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>{locale === "ar" ? "العملة" : "Currency"}</Label>
                        <Select
                          value={settings.currency}
                          onValueChange={(value) => 
                            setSettings(prev => ({ ...prev, currency: value }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AED">AED - UAE Dirham</SelectItem>
                            <SelectItem value="USD">USD - US Dollar</SelectItem>
                            <SelectItem value="EUR">EUR - Euro</SelectItem>
                            <SelectItem value="SAR">SAR - Saudi Riyal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="flex items-center gap-2">
                          {settings.theme === "dark" ? (
                            <Moon className="h-4 w-4" />
                          ) : (
                            <Sun className="h-4 w-4" />
                          )}
                          {locale === "ar" ? "الوضع الداكن" : "Dark Mode"}
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          {locale === "ar" 
                            ? "تفعيل المظهر الداكن للموقع"
                            : "Enable dark theme for the website"
                          }
                        </p>
                      </div>
                      <Switch
                        checked={settings.theme === "dark"}
                        onCheckedChange={(checked) => 
                          setSettings(prev => ({ ...prev, theme: checked ? "dark" : "light" }))
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
                
                {/* Change Password */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="h-5 w-5 text-primary" />
                      {t("store.changePassword")}
                    </CardTitle>
                    <CardDescription>
                      {locale === "ar" 
                        ? "تأكد من استخدام كلمة مرور قوية"
                        : "Make sure to use a strong password"
                      }
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handlePasswordChange} className="space-y-4">
                      <div className="space-y-2">
                        <Label>{locale === "ar" ? "كلمة المرور الحالية" : "Current Password"}</Label>
                        <div className="relative">
                          <Input
                            type={showCurrentPassword ? "text" : "password"}
                            value={passwordForm.currentPassword}
                            onChange={(e) => setPasswordForm(prev => ({ 
                              ...prev, 
                              currentPassword: e.target.value 
                            }))}
                            required
                          />
                          <button
                            type="button"
                            className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          >
                            {showCurrentPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>{locale === "ar" ? "كلمة المرور الجديدة" : "New Password"}</Label>
                        <div className="relative">
                          <Input
                            type={showNewPassword ? "text" : "password"}
                            value={passwordForm.newPassword}
                            onChange={(e) => setPasswordForm(prev => ({ 
                              ...prev, 
                              newPassword: e.target.value 
                            }))}
                            required
                          />
                          <button
                            type="button"
                            className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                          >
                            {showNewPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>{t("store.confirmPassword")}</Label>
                        <Input
                          type="password"
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm(prev => ({ 
                            ...prev, 
                            confirmPassword: e.target.value 
                          }))}
                          required
                        />
                      </div>
                      <Button type="submit">
                        {t("store.changePassword")}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
                
                {/* Security */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "الأمان" : "Security"}
                    </CardTitle>
                    <CardDescription>
                      {locale === "ar" 
                        ? "إعدادات أمان حسابك"
                        : "Your account security settings"
                      }
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{locale === "ar" ? "المصادقة الثنائية" : "Two-Factor Authentication"}</Label>
                        <p className="text-sm text-muted-foreground">
                          {locale === "ar" 
                            ? "أضف طبقة حماية إضافية لحسابك"
                            : "Add an extra layer of security to your account"
                          }
                        </p>
                      </div>
                      <Switch
                        checked={settings.twoFactorAuth}
                        onCheckedChange={(checked) => 
                          setSettings(prev => ({ ...prev, twoFactorAuth: checked }))
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
                
                {/* Data & Privacy */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-destructive">
                      <Trash2 className="h-5 w-5" />
                      {locale === "ar" ? "البيانات والخصوصية" : "Data & Privacy"}
                    </CardTitle>
                    <CardDescription>
                      {locale === "ar" 
                        ? "إدارة بياناتك الشخصية"
                        : "Manage your personal data"
                      }
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button variant="outline" className="bg-transparent">
                        <Download className="h-4 w-4 me-2" />
                        {locale === "ar" ? "تصدير بياناتي" : "Export My Data"}
                      </Button>
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive">
                            <Trash2 className="h-4 w-4 me-2" />
                            {locale === "ar" ? "حذف الحساب" : "Delete Account"}
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              {locale === "ar" 
                                ? "هل أنت متأكد من حذف حسابك؟"
                                : "Are you sure you want to delete your account?"
                              }
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              {locale === "ar" 
                                ? "هذا الإجراء لا يمكن التراجع عنه. سيتم حذف جميع بياناتك بشكل نهائي."
                                : "This action cannot be undone. All your data will be permanently deleted."
                              }
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>
                              {locale === "ar" ? "إلغاء" : "Cancel"}
                            </AlertDialogCancel>
                            <AlertDialogAction onClick={handleDeleteAccount} className="bg-destructive hover:bg-destructive/90">
                              {locale === "ar" ? "حذف الحساب" : "Delete Account"}
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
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
