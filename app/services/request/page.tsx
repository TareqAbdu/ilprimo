"use client"

import React, { useState, useEffect, Suspense } from "react"
import {
  fetchServiceForms,
  fetchServiceFormBySlug,
  createServiceRequest,
  type ServiceForm,
  type ServiceFormField,
} from "@/lib/api"
import { useStore } from "@/lib/store/context"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { I18nProvider, useI18n } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  Wrench,
  Settings,
  ClipboardCheck,
  Lightbulb,
  FileText,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Upload,
  AlertCircle,
} from "lucide-react"

// ─── Service type configuration ─────────────────────
const serviceTypeConfig: Record<
  string,
  {
    icon: React.ElementType
    color: string
    bgColor: string
    borderColor: string
    titleEn: string
    titleAr: string
    descEn: string
    descAr: string
  }
> = {
  installation: {
    icon: Wrench,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    borderColor: "border-blue-200 dark:border-blue-800",
    titleEn: "Installation",
    titleAr: "تركيب",
    descEn: "Professional installation of security systems, networks & ELV equipment",
    descAr: "تركيب احترافي لأنظمة الأمن والشبكات ومعدات الجهد المنخفض",
  },
  repair: {
    icon: Settings,
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-950/30",
    borderColor: "border-red-200 dark:border-red-800",
    titleEn: "Repair",
    titleAr: "إصلاح",
    descEn: "Expert diagnosis and repair for all types of ELV systems",
    descAr: "تشخيص وإصلاح متخصص لجميع أنواع أنظمة الجهد المنخفض",
  },
  maintenance: {
    icon: ClipboardCheck,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    borderColor: "border-green-200 dark:border-green-800",
    titleEn: "Maintenance",
    titleAr: "صيانة",
    descEn: "Scheduled maintenance plans to keep your systems running perfectly",
    descAr: "خطط صيانة دورية للحفاظ على عمل أنظمتك بشكل مثالي",
  },
  consultation: {
    icon: Lightbulb,
    color: "text-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950/30",
    borderColor: "border-purple-200 dark:border-purple-800",
    titleEn: "Consultation",
    titleAr: "استشارة",
    descEn: "Get expert advice on the best solutions for your facility",
    descAr: "احصل على نصيحة الخبراء حول أفضل الحلول لمنشأتك",
  },
}

const fallbackServiceTypes = Object.entries(serviceTypeConfig).map(([key, config]) => ({
  id: 0,
  name: config.titleEn,
  slug: key,
  service_type: key,
  description: config.descEn,
  fields: [],
}))

// ─── Dynamic field renderer ─────────────────────────
function DynamicField({
  field,
  value,
  onChange,
  locale,
}: {
  field: ServiceFormField
  value: any
  onChange: (val: any) => void
  locale: string
}) {
  const baseInputClass = "bg-background"

  switch (field.type) {
    case "text":
      return (
        <Input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder || ""}
          required={field.required}
          className={baseInputClass}
        />
      )

    case "number":
      return (
        <Input
          type="number"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder || ""}
          required={field.required}
          className={baseInputClass}
        />
      )

    case "date":
      return (
        <Input
          type="date"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
          className={baseInputClass}
        />
      )

    case "textarea":
      return (
        <Textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder || ""}
          required={field.required}
          rows={4}
          className={cn(baseInputClass, "resize-none")}
        />
      )

    case "select":
      return (
        <select
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          required={field.required}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="">
            {field.placeholder || (locale === "ar" ? "اختر..." : "Select...")}
          </option>
          {field.options?.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      )

    case "radio":
      return (
        <div className="flex flex-wrap gap-3">
          {field.options?.map((opt) => (
            <label
              key={opt}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition-colors",
                value === opt
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border hover:border-primary/50"
              )}
            >
              <input
                type="radio"
                name={field.key}
                value={opt}
                checked={value === opt}
                onChange={(e) => onChange(e.target.value)}
                className="accent-primary"
              />
              <span className="text-sm">{opt}</span>
            </label>
          ))}
        </div>
      )

    case "checkbox":
      return (
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={!!value}
            onChange={(e) => onChange(e.target.checked)}
            className="h-4 w-4 rounded accent-primary"
          />
          <span className="text-sm text-muted-foreground">
            {field.placeholder || field.label}
          </span>
        </label>
      )

    case "file":
      return (
        <div className="relative">
          <label className="flex items-center gap-3 px-4 py-3 rounded-lg border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors bg-background">
            <Upload className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {value ? (typeof value === "string" ? value : "File selected") : (locale === "ar" ? "اختر ملف..." : "Choose a file...")}
            </span>
            <input
              type="file"
              onChange={(e) => onChange(e.target.files?.[0]?.name || "")}
              className="sr-only"
            />
          </label>
        </div>
      )

    case "location":
      return (
        <Input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder || (locale === "ar" ? "أدخل الموقع أو العنوان" : "Enter location or address")}
          required={field.required}
          className={baseInputClass}
        />
      )

    default:
      return (
        <Input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder || ""}
          required={field.required}
          className={baseInputClass}
        />
      )
  }
}

// ─── Step indicators ────────────────────────────────
function StepIndicator({ currentStep, locale }: { currentStep: number; locale: string }) {
  const steps = [
    { num: 1, en: "Choose Service", ar: "اختر الخدمة" },
    { num: 2, en: "Fill Details", ar: "أدخل التفاصيل" },
    { num: 3, en: "Confirmation", ar: "التأكيد" },
  ]

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10">
      {steps.map((step, idx) => (
        <React.Fragment key={step.num}>
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                currentStep >= step.num
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {currentStep > step.num ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                step.num
              )}
            </div>
            <span
              className={cn(
                "hidden sm:block text-sm font-medium",
                currentStep >= step.num
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {locale === "ar" ? step.ar : step.en}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div
              className={cn(
                "h-0.5 w-8 sm:w-16 rounded-full transition-colors",
                currentStep > step.num ? "bg-primary" : "bg-muted"
              )}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

// ─── Main content component ─────────────────────────
function ServiceRequestContent() {
  const { locale, dir } = useI18n()
  const searchParams = useSearchParams()
  const orderId = searchParams.get("order_id")
  const isRTL = locale === "ar"
  
  // Get authenticated user from store
  const { user, isAuthenticated } = useStore()

  // State
  const [step, setStep] = useState(1)
  const [forms, setForms] = useState<ServiceForm[]>([])
  const [selectedForm, setSelectedForm] = useState<ServiceForm | null>(null)
  const [isLoadingForms, setIsLoadingForms] = useState(true)
  const [isLoadingForm, setIsLoadingForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resultNumber, setResultNumber] = useState<string | null>(null)

  // Customer info - auto-fill from authenticated user
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [customerAddress, setCustomerAddress] = useState("")

  // Dynamic form field values
  const [formData, setFormData] = useState<Record<string, any>>({})
  
  // Auto-fill customer info from authenticated user
  useEffect(() => {
    if (isAuthenticated && user) {
      if (!customerName && user.name) setCustomerName(user.name)
      if (!customerEmail && user.email) setCustomerEmail(user.email)
      if (!customerPhone && user.phone) setCustomerPhone(user.phone)
    }
  }, [isAuthenticated, user]) // eslint-disable-line react-hooks/exhaustive-deps

  // Fetch available forms on mount
  useEffect(() => {
    setIsLoadingForms(true)
    fetchServiceForms({
      lang: locale,
      order_id: orderId ? Number(orderId) : undefined,
    })
      .then((data) => {
        setForms(data.length > 0 ? data : (fallbackServiceTypes as ServiceForm[]))
      })
      .catch(() => {
        setForms(fallbackServiceTypes as ServiceForm[])
      })
      .finally(() => setIsLoadingForms(false))
  }, [locale, orderId])

  // Handle service type selection
  const handleSelectType = async (form: ServiceForm) => {
    setError(null)
    if (form.fields && form.fields.length > 0) {
      setSelectedForm(form)
      setFormData({})
      setStep(2)
      return
    }

    // Load full form with fields
    setIsLoadingForm(true)
    try {
      const fullForm = await fetchServiceFormBySlug(form.slug, locale)
      if (fullForm) {
        setSelectedForm(fullForm)
        setFormData({})
        setStep(2)
      } else {
        // Use form as-is (no dynamic fields)
        setSelectedForm(form)
        setFormData({})
        setStep(2)
      }
    } catch {
      setSelectedForm(form)
      setFormData({})
      setStep(2)
    } finally {
      setIsLoadingForm(false)
    }
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedForm) return

    setIsSubmitting(true)
    setError(null)

    try {
      const result = await createServiceRequest({
        service_form_id: selectedForm.id,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone || undefined,
        customer_address: customerAddress || undefined,
        form_data: formData,
        order_id: orderId ? Number(orderId) : undefined,
      })

      if (result.success && result.data) {
        setResultNumber(result.data.request_number)
        setStep(3)
      } else {
        setError(
          result.message ||
            (locale === "ar"
              ? "حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى."
              : "Something went wrong. Please try again.")
        )
      }
    } catch {
      setError(
        locale === "ar"
          ? "فشل الاتصال بالخادم. يرجى المحاولة لاحقاً."
          : "Failed to connect to server. Please try again later."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  // Update a single dynamic field value
  const updateFieldValue = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  // Get config for a service type
  const getConfig = (serviceType: string) => {
    return (
      serviceTypeConfig[serviceType] ||
      serviceTypeConfig["consultation"]
    )
  }

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(74,44,122,0.3)_0%,transparent_50%)]" />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              {locale === "ar" ? "طلب خدمة" : "Service Request"}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              {locale === "ar" ? "اطلب خدمة" : "Request a Service"}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {locale === "ar"
                ? "اختر نوع الخدمة التي تحتاجها واملأ النموذج. سيتواصل معك فريقنا خلال 24 ساعة."
                : "Choose the service you need and fill out the form. Our team will get back to you within 24 hours."}
            </p>
            {orderId && (
              <Badge className="mt-4 bg-accent text-accent-foreground">
                {locale === "ar"
                  ? `مرتبط بالطلب #${orderId}`
                  : `Linked to Order #${orderId}`}
              </Badge>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <StepIndicator currentStep={step} locale={locale} />

            {/* ─── Step 1: Choose Service Type ─────────── */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-center mb-2">
                  {locale === "ar" ? "اختر نوع الخدمة" : "Choose Service Type"}
                </h2>
                <p className="text-muted-foreground text-center mb-8">
                  {locale === "ar"
                    ? "حدد نوع الخدمة التي تحتاجها"
                    : "Select the type of service you need"}
                </p>

                {isLoadingForms ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                    {forms.map((form) => {
                      const config = getConfig(form.service_type || form.slug)
                      const IconComponent = config.icon
                      return (
                        <Card
                          key={form.slug}
                          className={cn(
                            "group cursor-pointer transition-all duration-200 hover:shadow-lg border-2",
                            config.borderColor,
                            "hover:scale-[1.02]"
                          )}
                          onClick={() => handleSelectType(form)}
                        >
                          <CardContent className="p-6 lg:p-8">
                            <div
                              className={cn(
                                "w-14 h-14 rounded-xl flex items-center justify-center mb-4",
                                config.bgColor
                              )}
                            >
                              <IconComponent className={cn("h-7 w-7", config.color)} />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                              {locale === "ar" ? config.titleAr : (form.name || config.titleEn)}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {locale === "ar" ? config.descAr : (form.description || config.descEn)}
                            </p>
                            <div className="mt-4 flex items-center text-primary text-sm font-medium">
                              {locale === "ar" ? "اختر هذه الخدمة" : "Choose this service"}
                              {isRTL ? (
                                <ChevronLeft className="h-4 w-4 ms-1 group-hover:-translate-x-1 transition-transform" />
                              ) : (
                                <ChevronRight className="h-4 w-4 ms-1 group-hover:translate-x-1 transition-transform" />
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                )}

                {isLoadingForm && (
                  <div className="fixed inset-0 bg-background/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-card p-8 rounded-2xl shadow-lg text-center">
                      <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground">
                        {locale === "ar" ? "جاري تحميل النموذج..." : "Loading form..."}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ─── Step 2: Fill Form ─────────────────── */}
            {step === 2 && selectedForm && (
              <div>
                <button
                  onClick={() => {
                    setStep(1)
                    setSelectedForm(null)
                    setError(null)
                  }}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
                >
                  <ArrowLeft className={cn("h-4 w-4", isRTL && "rotate-180")} />
                  {locale === "ar" ? "رجوع لاختيار الخدمة" : "Back to service selection"}
                </button>

                <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
                  {/* Form Header */}
                  <div className="px-6 lg:px-10 py-6 border-b border-border/50 bg-muted/30">
                    <div className="flex items-center gap-4">
                      {(() => {
                        const config = getConfig(selectedForm.service_type || selectedForm.slug)
                        const IconComp = config.icon
                        return (
                          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", config.bgColor)}>
                            <IconComp className={cn("h-6 w-6", config.color)} />
                          </div>
                        )
                      })()}
                      <div>
                        <h2 className="text-xl font-bold text-foreground">
                          {selectedForm.name}
                        </h2>
                        <p className="text-sm text-muted-foreground">{selectedForm.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Form Body */}
                  <form onSubmit={handleSubmit} className="px-6 lg:px-10 py-8 space-y-8">
                    {/* Customer Information */}
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-primary" />
                        {locale === "ar" ? "معلوماتك" : "Your Information"}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            {locale === "ar" ? "الاسم الكامل" : "Full Name"} *
                          </label>
                          <Input
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder={locale === "ar" ? "أدخل اسمك الكامل" : "Enter your full name"}
                            required
                            className="bg-background"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            {locale === "ar" ? "البريد الإلكتروني" : "Email Address"} *
                          </label>
                          <Input
                            type="email"
                            value={customerEmail}
                            onChange={(e) => setCustomerEmail(e.target.value)}
                            placeholder={locale === "ar" ? "أدخل بريدك الإلكتروني" : "Enter your email"}
                            required
                            className="bg-background"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            {locale === "ar" ? "رقم الهاتف" : "Phone Number"}
                          </label>
                          <Input
                            type="tel"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder={locale === "ar" ? "أدخل رقم هاتفك" : "Enter your phone number"}
                            className="bg-background"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            {locale === "ar" ? "العنوان" : "Address"}
                          </label>
                          <Input
                            type="text"
                            value={customerAddress}
                            onChange={(e) => setCustomerAddress(e.target.value)}
                            placeholder={locale === "ar" ? "أدخل عنوانك" : "Enter your address"}
                            className="bg-background"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Dynamic Fields */}
                    {selectedForm.fields && selectedForm.fields.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                          <ClipboardCheck className="h-5 w-5 text-primary" />
                          {locale === "ar" ? "تفاصيل الخدمة" : "Service Details"}
                        </h3>
                        <div className="space-y-5">
                          {selectedForm.fields.map((field) => (
                            <div key={field.key}>
                              <label className="block text-sm font-medium text-foreground mb-2">
                                {field.label}
                                {field.required && " *"}
                              </label>
                              <DynamicField
                                field={field}
                                value={formData[field.key]}
                                onChange={(val) => updateFieldValue(field.key, val)}
                                locale={locale}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Error Message */}
                    {error && (
                      <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                        <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                      </div>
                    )}

                    {/* Submit Button */}
                    <div className="pt-2">
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <Loader2 className="h-5 w-5 animate-spin" />
                            {locale === "ar" ? "جاري الإرسال..." : "Submitting..."}
                          </span>
                        ) : (
                          <>
                            <CheckCircle2 className="h-5 w-5 me-2" />
                            {locale === "ar" ? "إرسال الطلب" : "Submit Request"}
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* ─── Step 3: Success ────────────────────── */}
            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-950/30 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-3">
                  {locale === "ar" ? "تم إرسال طلبك بنجاح!" : "Request Submitted Successfully!"}
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  {locale === "ar"
                    ? "سيتواصل معك فريقنا خلال 24 ساعة. يمكنك تتبع طلبك باستخدام الرقم أدناه."
                    : "Our team will contact you within 24 hours. You can track your request using the number below."}
                </p>

                {resultNumber && (
                  <div className="bg-card border border-border rounded-2xl p-6 max-w-md mx-auto mb-8">
                    <p className="text-sm text-muted-foreground mb-2">
                      {locale === "ar" ? "رقم الطلب" : "Request Number"}
                    </p>
                    <p className="text-3xl font-bold text-primary tracking-wider">
                      {resultNumber}
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Link
                      href={`/track?number=${resultNumber || ""}&email=${encodeURIComponent(customerEmail)}`}
                    >
                      {locale === "ar" ? "تتبع طلبك" : "Track Your Request"}
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/">
                      {locale === "ar" ? "العودة للرئيسية" : "Back to Home"}
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

// ─── Page wrapper with Suspense ─────────────────────
function ServiceRequestWithSuspense() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <ServiceRequestContent />
    </Suspense>
  )
}

export default function ServiceRequestPage() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <ServiceRequestWithSuspense />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </I18nProvider>
  )
}
