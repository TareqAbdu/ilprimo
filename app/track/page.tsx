"use client"

import React, { useState, useEffect, Suspense, useRef } from "react"
import {
  fetchServiceRequest,
  addServiceRequestMessage,
  type ServiceRequestData,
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
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
  Package,
  MessageSquare,
  Send,
  User,
  Headphones,
  FileText,
  DollarSign,
  Calendar,
  ArrowRight,
  ShieldCheck,
  CircleDot,
  XCircle,
} from "lucide-react"

// ─── Status configuration ───────────────────────────
const statusConfig: Record<string, { color: string; bgColor: string; icon: React.ElementType; labelEn: string; labelAr: string }> = {
  pending: {
    color: "text-yellow-600",
    bgColor: "bg-yellow-100 dark:bg-yellow-950/30",
    icon: Clock,
    labelEn: "Pending",
    labelAr: "قيد الانتظار",
  },
  in_progress: {
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-950/30",
    icon: CircleDot,
    labelEn: "In Progress",
    labelAr: "قيد التنفيذ",
  },
  scheduled: {
    color: "text-purple-600",
    bgColor: "bg-purple-100 dark:bg-purple-950/30",
    icon: Calendar,
    labelEn: "Scheduled",
    labelAr: "مجدول",
  },
  completed: {
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-950/30",
    icon: CheckCircle2,
    labelEn: "Completed",
    labelAr: "مكتمل",
  },
  cancelled: {
    color: "text-red-600",
    bgColor: "bg-red-100 dark:bg-red-950/30",
    icon: XCircle,
    labelEn: "Cancelled",
    labelAr: "ملغي",
  },
}

function getStatusConfig(status: string) {
  return statusConfig[status] || statusConfig["pending"]
}

function formatDate(dateStr: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateStr))
  } catch {
    return dateStr
  }
}

// ─── Main content ───────────────────────────────────
function TrackContent() {
  const { locale, dir } = useI18n()
  const searchParams = useSearchParams()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user, isAuthenticated } = useStore()

  const [requestNumber, setRequestNumber] = useState(searchParams.get("number") || "")
  const [email, setEmail] = useState(searchParams.get("email") || "")
  const [isSearching, setIsSearching] = useState(false)
  const [data, setData] = useState<ServiceRequestData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  // Message form
  const [newMessage, setNewMessage] = useState("")
  const [senderName, setSenderName] = useState("")
  const [isSendingMessage, setIsSendingMessage] = useState(false)
  const [messageSent, setMessageSent] = useState(false)

  // Auto-fill email from authenticated user if not provided via URL
  useEffect(() => {
    if (!email && isAuthenticated && user?.email) {
      setEmail(user.email)
    }
  }, [isAuthenticated, user]) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-search if URL params provided
  useEffect(() => {
    const num = searchParams.get("number")
    const em = searchParams.get("email")
    if (num && em) {
      setRequestNumber(num)
      setEmail(em)
      handleSearch(num, em)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Scroll messages to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [data?.messages])

  async function handleSearch(num?: string, em?: string) {
    const searchNum = num || requestNumber
    const searchEmail = em || email
    if (!searchNum.trim() || !searchEmail.trim()) return

    setIsSearching(true)
    setError(null)
    setHasSearched(true)

    try {
      const result = await fetchServiceRequest(searchNum.trim(), searchEmail.trim())
      if (result) {
        setData(result)
        setSenderName(result.customer.name)
      } else {
        setData(null)
        setError(
          locale === "ar"
            ? "لم يتم العثور على طلب بهذا الرقم والبريد الإلكتروني. يرجى التحقق والمحاولة مرة أخرى."
            : "No request found with this number and email. Please check and try again."
        )
      }
    } catch {
      setError(
        locale === "ar"
          ? "فشل الاتصال بالخادم. يرجى المحاولة لاحقاً."
          : "Failed to connect to server. Please try again later."
      )
    } finally {
      setIsSearching(false)
    }
  }

  async function handleSendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!newMessage.trim() || !data) return

    setIsSendingMessage(true)
    setMessageSent(false)

    try {
      const success = await addServiceRequestMessage(data.request_number, {
        email,
        message: newMessage.trim(),
        sender_name: senderName || data.customer.name,
      })

      if (success) {
        setNewMessage("")
        setMessageSent(true)
        // Refresh data to get the new message
        const refreshed = await fetchServiceRequest(data.request_number, email)
        if (refreshed) setData(refreshed)
        setTimeout(() => setMessageSent(false), 3000)
      }
    } catch {
      // Silent fail
    } finally {
      setIsSendingMessage(false)
    }
  }

  return (
    <div dir={dir}>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-primary/10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              {locale === "ar" ? "تتبع الطلب" : "Track Request"}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              {locale === "ar" ? "تتبع طلب الخدمة" : "Track Your Service Request"}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {locale === "ar"
                ? "أدخل رقم الطلب وبريدك الإلكتروني لمتابعة حالة طلبك"
                : "Enter your request number and email to check your service request status"}
            </p>
          </div>
        </div>
      </section>

      {/* Search Form */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="border-border/50">
              <CardContent className="p-6 lg:p-8">
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleSearch()
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {locale === "ar" ? "رقم الطلب" : "Request Number"}
                      </label>
                      <Input
                        type="text"
                        value={requestNumber}
                        onChange={(e) => setRequestNumber(e.target.value)}
                        placeholder={locale === "ar" ? "مثال: SR-20260001" : "e.g. SR-20260001"}
                        required
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {locale === "ar" ? "البريد الإلكتروني" : "Email Address"}
                      </label>
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={locale === "ar" ? "أدخل بريدك الإلكتروني" : "Enter your email"}
                        required
                        className="bg-background"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    disabled={isSearching}
                  >
                    {isSearching ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {locale === "ar" ? "جاري البحث..." : "Searching..."}
                      </span>
                    ) : (
                      <>
                        <Search className="h-5 w-5 me-2" />
                        {locale === "ar" ? "بحث" : "Search"}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Error */}
          {error && (
            <div className="max-w-2xl mx-auto mt-6">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
              </div>
            </div>
          )}

          {/* No results */}
          {hasSearched && !isSearching && !data && !error && (
            <div className="max-w-2xl mx-auto mt-6 text-center py-10">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {locale === "ar" ? "لم يتم العثور على نتائج" : "No results found"}
              </p>
            </div>
          )}

          {/* ─── Results ─────────────────────────────── */}
          {data && (
            <div className="max-w-4xl mx-auto mt-10 space-y-6">
              {/* Status Header */}
              <Card className="border-border/50 overflow-hidden">
                <div className="bg-muted/30 px-6 lg:px-8 py-6 border-b border-border/50">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {locale === "ar" ? "رقم الطلب" : "Request Number"}
                      </p>
                      <h2 className="text-2xl font-bold text-foreground">
                        {data.request_number}
                      </h2>
                    </div>
                    <div className="flex items-center gap-3">
                      {(() => {
                        const sc = getStatusConfig(data.status)
                        const StatusIcon = sc.icon
                        return (
                          <Badge
                            className={cn(
                              "px-4 py-2 text-sm font-semibold border-0",
                              sc.bgColor,
                              sc.color
                            )}
                          >
                            <StatusIcon className="h-4 w-4 me-2" />
                            {locale === "ar" ? sc.labelAr : sc.labelEn}
                          </Badge>
                        )
                      })()}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6 lg:p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {locale === "ar" ? "نوع الخدمة" : "Service Type"}
                      </p>
                      <p className="text-sm font-medium">{data.form_name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {locale === "ar" ? "العميل" : "Customer"}
                      </p>
                      <p className="text-sm font-medium">{data.customer.name}</p>
                    </div>
                    {data.scheduled_date && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {locale === "ar" ? "تاريخ الموعد" : "Scheduled Date"}
                        </p>
                        <p className="text-sm font-medium">{formatDate(data.scheduled_date)}</p>
                      </div>
                    )}
                    {data.estimated_amount !== null && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          {locale === "ar" ? "التكلفة المقدرة" : "Estimated Cost"}
                        </p>
                        <p className="text-sm font-bold text-primary">AED {data.estimated_amount}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {locale === "ar" ? "تاريخ الإنشاء" : "Created"}
                      </p>
                      <p className="text-sm font-medium">{formatDate(data.created_at)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Form Data */}
              {data.form_data && Object.keys(data.form_data).length > 0 && (
                <Card className="border-border/50">
                  <div className="px-6 lg:px-8 py-4 border-b border-border/50">
                    <h3 className="font-semibold flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "تفاصيل الطلب" : "Request Details"}
                    </h3>
                  </div>
                  <CardContent className="p-6 lg:p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {Object.entries(data.form_data).map(([key, val]) => (
                        <div key={key} className="bg-muted/30 rounded-lg p-3">
                          <p className="text-xs text-muted-foreground mb-1 capitalize">
                            {key.replace(/_/g, " ")}
                          </p>
                          <p className="text-sm font-medium">
                            {typeof val === "boolean"
                              ? val
                                ? "Yes"
                                : "No"
                              : String(val)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Order Details (if linked) */}
              {data.order && (
                <Card className="border-border/50">
                  <div className="px-6 lg:px-8 py-4 border-b border-border/50">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "تفاصيل الطلب المرتبط" : "Linked Order Details"}
                    </h3>
                  </div>
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {locale === "ar" ? "رقم الطلب" : "Order #"}
                        </p>
                        <p className="font-bold">{data.order.order_number}</p>
                      </div>
                      <p className="text-lg font-bold text-primary">AED {data.order.total}</p>
                    </div>
                    <div className="border-t border-border pt-4 space-y-3">
                      {data.order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-foreground">{item.name}</span>
                            <span className="text-muted-foreground">x{item.quantity}</span>
                          </div>
                          <span className="font-medium">AED {item.total}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* CRM / Estimate Details */}
              {data.crm && (
                <Card className="border-border/50">
                  <div className="px-6 lg:px-8 py-4 border-b border-border/50">
                    <h3 className="font-semibold flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-primary" />
                      {locale === "ar" ? "تفاصيل التقدير" : "Estimate Details"}
                    </h3>
                  </div>
                  <CardContent className="p-6 lg:p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {Object.entries(data.crm).map(([key, val]) => (
                        <div key={key} className="bg-muted/30 rounded-lg p-3">
                          <p className="text-xs text-muted-foreground mb-1 capitalize">
                            {key.replace(/_/g, " ")}
                          </p>
                          <p className="text-sm font-medium">{String(val)}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* ─── Messages ────────────────────────── */}
              <Card className="border-border/50">
                <div className="px-6 lg:px-8 py-4 border-b border-border/50">
                  <h3 className="font-semibold flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    {locale === "ar" ? "المحادثات" : "Messages"}
                    {data.messages.length > 0 && (
                      <Badge variant="secondary" className="ms-2">
                        {data.messages.length}
                      </Badge>
                    )}
                  </h3>
                </div>
                <CardContent className="p-0">
                  {/* Messages list */}
                  <div className="max-h-96 overflow-y-auto p-6 lg:p-8 space-y-4">
                    {data.messages.length === 0 ? (
                      <div className="text-center py-8">
                        <MessageSquare className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-40" />
                        <p className="text-sm text-muted-foreground">
                          {locale === "ar" ? "لا توجد رسائل بعد" : "No messages yet"}
                        </p>
                      </div>
                    ) : (
                      data.messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={cn(
                            "flex gap-3",
                            msg.sender_type === "customer" ? "flex-row-reverse" : ""
                          )}
                        >
                          <div
                            className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                              msg.sender_type === "customer"
                                ? "bg-primary/10 text-primary"
                                : "bg-accent/10 text-accent"
                            )}
                          >
                            {msg.sender_type === "customer" ? (
                              <User className="h-4 w-4" />
                            ) : (
                              <Headphones className="h-4 w-4" />
                            )}
                          </div>
                          <div
                            className={cn(
                              "max-w-[75%] rounded-2xl px-4 py-3",
                              msg.sender_type === "customer"
                                ? "bg-primary text-primary-foreground rounded-tr-sm"
                                : "bg-muted rounded-tl-sm"
                            )}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className={cn(
                                "text-xs font-semibold",
                                msg.sender_type === "customer" ? "text-primary-foreground/80" : "text-muted-foreground"
                              )}>
                                {msg.sender_name}
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed">{msg.message}</p>
                            <p
                              className={cn(
                                "text-[10px] mt-1.5",
                                msg.sender_type === "customer"
                                  ? "text-primary-foreground/60"
                                  : "text-muted-foreground"
                              )}
                            >
                              {formatDate(msg.created_at)}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Add message form */}
                  <div className="border-t border-border p-4 lg:px-8">
                    <form onSubmit={handleSendMessage} className="space-y-3">
                      <div className="flex gap-3">
                        <Textarea
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder={locale === "ar" ? "اكتب رسالتك..." : "Type your message..."}
                          required
                          rows={2}
                          className="bg-background resize-none flex-1"
                        />
                        <Button
                          type="submit"
                          size="icon"
                          className="h-auto w-12 bg-primary hover:bg-primary/90 text-primary-foreground self-end"
                          disabled={isSendingMessage || !newMessage.trim()}
                        >
                          {isSendingMessage ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Send className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      {messageSent && (
                        <p className="text-xs text-green-600 flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          {locale === "ar" ? "تم إرسال الرسالة" : "Message sent"}
                        </p>
                      )}
                    </form>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button variant="outline" asChild>
                  <Link href={`/my-portal?email=${encodeURIComponent(email)}`}>
                    <ShieldCheck className="h-4 w-4 me-2" />
                    {locale === "ar" ? "بوابة العميل" : "My Portal"}
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/services/request">
                    <ArrowRight className="h-4 w-4 me-2" />
                    {locale === "ar" ? "طلب خدمة جديدة" : "New Service Request"}
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

// ─── Suspense wrapper ───────────────────────────────
function TrackWithSuspense() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <TrackContent />
    </Suspense>
  )
}

export default function TrackPage() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <TrackWithSuspense />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </I18nProvider>
  )
}
