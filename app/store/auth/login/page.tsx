"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, Mail, Phone, Eye, EyeOff } from "lucide-react"
import { PageHeader } from "@/components/store/page-header"

export default function LoginPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login, loginWithPhone } = useStore()
  
  const redirect = searchParams.get("redirect") || "/store/products"
  
  const [loginMethod, setLoginMethod] = useState<"email" | "phone">("email")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)
    
    let result
    if (loginMethod === "email") {
      if (!email || !password) {
        setError(locale === "ar" ? "الرجاء ملء جميع الحقول" : "Please fill in all fields")
        setIsLoading(false)
        return
      }
      result = await login(email, password)
    } else {
      if (!phone || !password) {
        setError(locale === "ar" ? "الرجاء ملء جميع الحقول" : "Please fill in all fields")
        setIsLoading(false)
        return
      }
      result = await loginWithPhone(phone, password)
    }
    
    setIsLoading(false)
    
    if (result.success) {
      router.push(redirect)
    } else {
      setError(result.message)
    }
  }
  
  return (
    <>
      <PageHeader
        title={t("store.login")}
        subtitle={locale === "ar" 
          ? "سجل دخولك للمتابعة" 
          : "Sign in to your account to continue"
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.login") },
        ]}
        variant="gradient"
      />

      <div className="min-h-[60vh] flex items-center justify-center py-12 px-4 bg-muted/30">
        <Card className="w-full max-w-md border-0 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{locale === "ar" ? "مرحباً بعودتك" : "Welcome Back"}</CardTitle>
            <CardDescription>
              {locale === "ar" 
                ? "أدخل بياناتك للدخول إلى حسابك" 
                : "Enter your credentials to access your account"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={loginMethod} onValueChange={(v) => setLoginMethod(v as "email" | "phone")}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="email" className="gap-2">
                  <Mail className="h-4 w-4" />
                  {t("store.email")}
                </TabsTrigger>
                <TabsTrigger value="phone" className="gap-2">
                  <Phone className="h-4 w-4" />
                  {t("store.phone")}
                </TabsTrigger>
              </TabsList>
            
              <form onSubmit={handleLogin}>
                <TabsContent value="email" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">{t("store.email")}</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </div>
                </TabsContent>
              
                <TabsContent value="phone" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t("store.phone")}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+971 50 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      autoComplete="tel"
                    />
                  </div>
                </TabsContent>
              
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">{t("store.password")}</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="********"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute end-0 top-0 h-full px-3"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Eye className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </div>
                
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="remember"
                        checked={rememberMe}
                        onCheckedChange={(checked) => setRememberMe(!!checked)}
                      />
                      <Label htmlFor="remember" className="text-sm cursor-pointer">
                        {t("store.rememberMe")}
                      </Label>
                    </div>
                    <Link href="/store/auth/forgot-password" className="text-sm text-primary hover:underline">
                      {t("store.forgotPassword")}
                    </Link>
                  </div>
                
                  {error && (
                    <p className="text-sm text-destructive text-center">{error}</p>
                  )}
                
                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 me-2 animate-spin" />
                        {locale === "ar" ? "جاري تسجيل الدخول..." : "Signing in..."}
                      </>
                    ) : (
                      t("store.login")
                    )}
                  </Button>
                </div>
              </form>
            </Tabs>
          
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">{t("store.noAccount")} </span>
              <Link 
                href={`/store/auth/register${redirect !== "/store/products" ? `?redirect=${redirect}` : ""}`} 
                className="text-primary hover:underline font-medium"
              >
                {t("store.register")}
              </Link>
            </div>
          
          </CardContent>
        </Card>
      </div>
    </>
  )
}
