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
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Loader2, Eye, EyeOff, Check, Mail, Phone, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { PageHeader } from "@/components/store/page-header"

export default function RegisterPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { register, sendEmailOTP, verifyEmailOTP, sendPhoneOTP, verifyPhoneOTP } = useStore()
  
  const redirect = searchParams.get("redirect") || "/store/products"
  
  const [step, setStep] = useState(1) // 1: form, 2: verify email, 3: verify phone
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  
  // Form data
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  
  // OTP
  const [emailOTP, setEmailOTP] = useState("")
  const [phoneOTP, setPhoneOTP] = useState("")
  const [emailVerified, setEmailVerified] = useState(false)
  const [phoneVerified, setPhoneVerified] = useState(false)
  const [otpSent, setOtpSent] = useState({ email: false, phone: false })
  const [otpCountdown, setOtpCountdown] = useState({ email: 0, phone: 0 })
  
  const startCountdown = (type: "email" | "phone") => {
    setOtpCountdown(prev => ({ ...prev, [type]: 60 }))
    const interval = setInterval(() => {
      setOtpCountdown(prev => {
        const newValue = prev[type] - 1
        if (newValue <= 0) {
          clearInterval(interval)
          return { ...prev, [type]: 0 }
        }
        return { ...prev, [type]: newValue }
      })
    }, 1000)
  }
  
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    if (!name || !email || !phone || !password || !confirmPassword) {
      setError(locale === "ar" ? "الرجاء ملء جميع الحقول" : "Please fill in all fields")
      return
    }
    
    if (password !== confirmPassword) {
      setError(locale === "ar" ? "كلمات المرور غير متطابقة" : "Passwords do not match")
      return
    }
    
    if (password.length < 6) {
      setError(locale === "ar" ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل" : "Password must be at least 6 characters")
      return
    }
    
    setIsLoading(true)
    
    const result = await register({ name, email, phone, password })
    
    setIsLoading(false)
    
    if (result.success) {
      setStep(2) // Move to email verification
    } else {
      setError(result.message)
    }
  }
  
  const handleSendEmailOTP = async () => {
    setIsLoading(true)
    const result = await sendEmailOTP(email)
    setIsLoading(false)
    
    if (result.success) {
      setOtpSent(prev => ({ ...prev, email: true }))
      startCountdown("email")
    } else {
      setError(result.message)
    }
  }
  
  const handleVerifyEmailOTP = async () => {
    if (emailOTP.length !== 6) return
    
    setIsLoading(true)
    const result = await verifyEmailOTP(email, emailOTP)
    setIsLoading(false)
    
    if (result.success) {
      setEmailVerified(true)
      setStep(3) // Move to phone verification
    } else {
      setError(result.message)
    }
  }
  
  const handleSendPhoneOTP = async () => {
    setIsLoading(true)
    const result = await sendPhoneOTP(phone)
    setIsLoading(false)
    
    if (result.success) {
      setOtpSent(prev => ({ ...prev, phone: true }))
      startCountdown("phone")
    } else {
      setError(result.message)
    }
  }
  
  const handleVerifyPhoneOTP = async () => {
    if (phoneOTP.length !== 6) return
    
    setIsLoading(true)
    const result = await verifyPhoneOTP(phone, phoneOTP)
    setIsLoading(false)
    
    if (result.success) {
      setPhoneVerified(true)
      router.push(redirect)
    } else {
      setError(result.message)
    }
  }
  
  const handleSkipVerification = () => {
    router.push(redirect)
  }
  
  return (
    <>
      <PageHeader
        title={
          step === 1 ? t("store.register") :
          step === 2 ? t("store.verifyEmail") :
          t("store.verifyPhone")
        }
        subtitle={
          step === 1 ? (locale === "ar" ? "أنشئ حسابك للمتابعة" : "Create your account to continue") :
          step === 2 ? (locale === "ar" ? `أدخل الرمز المرسل إلى ${email}` : `Enter the code sent to ${email}`) :
          (locale === "ar" ? `أدخل الرمز المرسل إلى ${phone}` : `Enter the code sent to ${phone}`)
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.register") },
        ]}
        variant="gradient"
      />

      <div className="min-h-[60vh] flex items-center justify-center py-12 px-4 bg-muted/30">
        <Card className="w-full max-w-md border-0 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {step === 1 && (locale === "ar" ? "إنشاء حساب جديد" : "Create Account")}
              {step === 2 && (locale === "ar" ? "تأكيد البريد الإلكتروني" : "Verify Email")}
              {step === 3 && (locale === "ar" ? "تأكيد رقم الهاتف" : "Verify Phone")}
            </CardTitle>
            <CardDescription>
              {step === 1 && (locale === "ar" ? "أدخل بياناتك للتسجيل" : "Enter your details to create an account")}
              {step === 2 && (locale === "ar" ? `تم إرسال رمز التحقق إلى ${email}` : `We sent a verification code to ${email}`)}
              {step === 3 && (locale === "ar" ? `تم إرسال رمز التحقق إلى ${phone}` : `We sent a verification code to ${phone}`)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-2 mb-6">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                    step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}>
                    {(s === 2 && emailVerified) || (s === 3 && phoneVerified) ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      s
                    )}
                  </div>
                  {s < 3 && <div className={cn("w-8 h-0.5 mx-1", step > s ? "bg-primary" : "bg-muted")} />}
                </div>
              ))}
            </div>
            
            {/* Step 1: Registration Form */}
            {step === 1 && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t("store.fullName")}</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={locale === "ar" ? "الاسم الكامل" : "Full Name"}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">{t("store.email")}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">{t("store.phone")}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 123 4567"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">{t("store.password")}</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="********"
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
                
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{t("store.confirmPassword")}</Label>
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="********"
                  />
                </div>
                
                {error && (
                  <p className="text-sm text-destructive text-center">{error}</p>
                )}
                
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 me-2 animate-spin" />
                      {locale === "ar" ? "جاري التسجيل..." : "Creating account..."}
                    </>
                  ) : (
                    <>
                      {t("store.register")}
                      <ArrowRight className="h-4 w-4 ms-2" />
                    </>
                  )}
                </Button>
              </form>
            )}
            
            {/* Step 2: Email Verification */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="h-8 w-8 text-primary" />
                  </div>
                </div>
                
                {!otpSent.email ? (
                  <Button onClick={handleSendEmailOTP} className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 me-2 animate-spin" />
                    ) : null}
                    {t("store.sendOTP")}
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <InputOTP maxLength={6} value={emailOTP} onChange={setEmailOTP}>
                        <InputOTPGroup>
                          {[0, 1, 2, 3, 4, 5].map((i) => (
                            <InputOTPSlot key={i} index={i} />
                          ))}
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                    
                    <Button onClick={handleVerifyEmailOTP} className="w-full" disabled={isLoading || emailOTP.length !== 6}>
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 me-2 animate-spin" />
                      ) : null}
                      {locale === "ar" ? "تأكيد" : "Verify"}
                    </Button>
                    
                    <div className="text-center">
                      {otpCountdown.email > 0 ? (
                        <p className="text-sm text-muted-foreground">
                          {locale === "ar" ? `إعادة الإرسال بعد ${otpCountdown.email} ثانية` : `Resend in ${otpCountdown.email}s`}
                        </p>
                      ) : (
                        <Button variant="link" onClick={handleSendEmailOTP} disabled={isLoading}>
                          {t("store.resendOTP")}
                        </Button>
                      )}
                    </div>
                  </div>
                )}
                
                {error && <p className="text-sm text-destructive text-center">{error}</p>}
                
                <Button variant="ghost" onClick={handleSkipVerification} className="w-full">
                  {locale === "ar" ? "تخطي التحقق الآن" : "Skip verification for now"}
                </Button>
              </div>
            )}
            
            {/* Step 3: Phone Verification */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="h-8 w-8 text-primary" />
                  </div>
                </div>
                
                {!otpSent.phone ? (
                  <Button onClick={handleSendPhoneOTP} className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 me-2 animate-spin" />
                    ) : null}
                    {t("store.sendOTP")}
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <InputOTP maxLength={6} value={phoneOTP} onChange={setPhoneOTP}>
                        <InputOTPGroup>
                          {[0, 1, 2, 3, 4, 5].map((i) => (
                            <InputOTPSlot key={i} index={i} />
                          ))}
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                    
                    <Button onClick={handleVerifyPhoneOTP} className="w-full" disabled={isLoading || phoneOTP.length !== 6}>
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 me-2 animate-spin" />
                      ) : null}
                      {locale === "ar" ? "تأكيد" : "Verify"}
                    </Button>
                    
                    <div className="text-center">
                      {otpCountdown.phone > 0 ? (
                        <p className="text-sm text-muted-foreground">
                          {locale === "ar" ? `إعادة الإرسال بعد ${otpCountdown.phone} ثانية` : `Resend in ${otpCountdown.phone}s`}
                        </p>
                      ) : (
                        <Button variant="link" onClick={handleSendPhoneOTP} disabled={isLoading}>
                          {t("store.resendOTP")}
                        </Button>
                      )}
                    </div>
                  </div>
                )}
                
                {error && <p className="text-sm text-destructive text-center">{error}</p>}
                
                <Button variant="ghost" onClick={handleSkipVerification} className="w-full">
                  {locale === "ar" ? "تخطي التحقق الآن" : "Skip verification for now"}
                </Button>
              </div>
            )}
            
            {step === 1 && (
              <div className="mt-6 text-center text-sm">
                <span className="text-muted-foreground">{t("store.haveAccount")} </span>
                <Link 
                  href={`/store/auth/login${redirect !== "/store/products" ? `?redirect=${redirect}` : ""}`} 
                  className="text-primary hover:underline font-medium"
                >
                  {t("store.login")}
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}
