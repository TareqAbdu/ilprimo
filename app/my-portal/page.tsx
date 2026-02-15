"use client"

import React, { useState, useEffect, Suspense } from "react"
import {
  fetchMyServiceRequests,
  fetchClientPortalOverview,
  fetchClientPortalAutoLogin,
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
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  Mail,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
  CircleDot,
  XCircle,
  FileText,
  BarChart3,
  ExternalLink,
  ArrowRight,
  ClipboardList,
  Wrench,
  Shield,
  LogIn,
  Calendar,
  Search,
} from "lucide-react"

// ─── Status helpers ─────────────────────────────────
const statusConfig: Record<string, { color: string; bgColor: string; textColor: string; icon: React.ElementType; labelEn: string; labelAr: string }> = {
  pending: {
    color: "border-yellow-200 dark:border-yellow-800",
    bgColor: "bg-yellow-50 dark:bg-yellow-950/30",
    textColor: "text-yellow-700 dark:text-yellow-400",
    icon: Clock,
    labelEn: "Pending",
    labelAr: "قيد الانتظار",
  },
  in_progress: {
    color: "border-blue-200 dark:border-blue-800",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    textColor: "text-blue-700 dark:text-blue-400",
    icon: CircleDot,
    labelEn: "In Progress",
    labelAr: "قيد التنفيذ",
  },
  scheduled: {
    color: "border-purple-200 dark:border-purple-800",
    bgColor: "bg-purple-50 dark:bg-purple-950/30",
    textColor: "text-purple-700 dark:text-purple-400",
    icon: Calendar,
    labelEn: "Scheduled",
    labelAr: "مجدول",
  },
  completed: {
    color: "border-green-200 dark:border-green-800",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    textColor: "text-green-700 dark:text-green-400",
    icon: CheckCircle2,
    labelEn: "Completed",
    labelAr: "مكتمل",
  },
  cancelled: {
    color: "border-red-200 dark:border-red-800",
    bgColor: "bg-red-50 dark:bg-red-950/30",
    textColor: "text-red-700 dark:text-red-400",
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
    }).format(new Date(dateStr))
  } catch {
    return dateStr
  }
}

// ─── Stats card ─────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType
  label: string
  value: string | number
  color: string
}) {
  return (
    <Card className="border-border/50">
      <CardContent className="p-5 flex items-center gap-4">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", color)}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  )
}

// ─── Main content ───────────────────────────────────
function PortalContent() {
  const { locale, dir } = useI18n()
  const searchParams = useSearchParams()
  const { user, isAuthenticated } = useStore()

  const [email, setEmail] = useState(searchParams.get("email") || "")
  const [isLoading, setIsLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Data
  const [requests, setRequests] = useState<any[]>([])
  const [overview, setOverview] = useState<any>(null)
  const [autoLoginUrl, setAutoLoginUrl] = useState<string | null>(null)
  const [isLoadingAutoLogin, setIsLoadingAutoLogin] = useState(false)

  // Filter
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Auto-fill email from authenticated user if not provided via URL
  useEffect(() => {
    const em = searchParams.get("email")
    if (!em && !email && isAuthenticated && user?.email) {
      setEmail(user.email)
      handleLogin(user.email)
    }
  }, [isAuthenticated, user]) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-login if email in URL
  useEffect(() => {
    const em = searchParams.get("email")
    if (em) {
      setEmail(em)
      handleLogin(em)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleLogin(em?: string) {
    const loginEmail = em || email
    if (!loginEmail.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const [requestsData, overviewData] = await Promise.all([
        fetchMyServiceRequests(loginEmail.trim()),
        fetchClientPortalOverview(loginEmail.trim()),
      ])

      if (requestsData.length > 0 || overviewData) {
        setRequests(requestsData)
        setOverview(overviewData)
        setIsLoggedIn(true)
      } else {
        setError(
          locale === "ar"
            ? "لم يتم العثور على طلبات لهذا البريد الإلكتروني."
            : "No requests found for this email address."
        )
      }
    } catch {
      setError(
        locale === "ar"
          ? "فشل الاتصال بالخادم. يرجى المحاولة لاحقاً."
          : "Failed to connect to server. Please try again later."
      )
    } finally {
      setIsLoading(false)
    }
  }

  async function handleAutoLogin() {
    setIsLoadingAutoLogin(true)
    try {
      const url = await fetchClientPortalAutoLogin(email)
      if (url) {
        setAutoLoginUrl(url)
        window.open(url, "_blank")
      }
    } catch {
      // Silent fail
    } finally {
      setIsLoadingAutoLogin(false)
    }
  }

  // Computed stats
  const totalRequests = requests.length
  const activeRequests = requests.filter(
    (r) => r.status === "pending" || r.status === "in_progress" || r.status === "scheduled"
  ).length
  const completedRequests = requests.filter((r) => r.status === "completed").length

  // Filtered requests
  const filteredRequests = requests.filter((r) => {
    const matchesStatus = statusFilter === "all" || r.status === statusFilter
    const matchesSearch =
      !searchQuery ||
      (r.request_number || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.form_name || "").toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <div dir={dir}>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              {locale === "ar" ? "بوابة العميل" : "Client Portal"}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              {locale === "ar" ? "بوابة العميل" : "My Portal"}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {locale === "ar"
                ? "أدخل بريدك الإلكتروني لعرض جميع طلبات الخدمة الخاصة بك"
                : "Enter your email to view all your service requests and manage your account"}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          {/* ─── Login Form ──────────────────────── */}
          {!isLoggedIn && (
            <div className="max-w-md mx-auto">
              <Card className="border-border/50">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Shield className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground mb-1">
                      {locale === "ar" ? "تسجيل الدخول" : "Sign In"}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {locale === "ar"
                        ? "أدخل البريد الإلكتروني المسجل في طلباتك"
                        : "Enter the email associated with your service requests"}
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      handleLogin()
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {locale === "ar" ? "البريد الإلكتروني" : "Email Address"}
                      </label>
                      <div className="relative">
                        <Mail className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={locale === "ar" ? "أدخل بريدك الإلكتروني" : "Enter your email"}
                          required
                          className="bg-background ps-10"
                        />
                      </div>
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="h-5 w-5 animate-spin" />
                          {locale === "ar" ? "جاري التحميل..." : "Loading..."}
                        </span>
                      ) : (
                        <>
                          <LogIn className="h-5 w-5 me-2" />
                          {locale === "ar" ? "دخول" : "Access Portal"}
                        </>
                      )}
                    </Button>
                  </form>

                  {error && (
                    <div className="mt-4 flex items-start gap-3 p-4 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                      <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick links */}
              <div className="mt-6 text-center space-y-2">
                <p className="text-sm text-muted-foreground">
                  {locale === "ar" ? "أو" : "Or"}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/track">
                      <Search className="h-4 w-4 me-2" />
                      {locale === "ar" ? "تتبع طلب محدد" : "Track a specific request"}
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/services/request">
                      <Wrench className="h-4 w-4 me-2" />
                      {locale === "ar" ? "طلب خدمة جديدة" : "New service request"}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* ─── Portal Dashboard ────────────────── */}
          {isLoggedIn && (
            <div className="max-w-5xl mx-auto space-y-8">
              {/* Welcome + Logout */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    {locale === "ar" ? "مرحباً" : "Welcome back"}
                  </h2>
                  <p className="text-sm text-muted-foreground">{email}</p>
                </div>
                <div className="flex gap-3">
                  {/* Auto-login to CRM portal */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAutoLogin}
                    disabled={isLoadingAutoLogin}
                  >
                    {isLoadingAutoLogin ? (
                      <Loader2 className="h-4 w-4 animate-spin me-2" />
                    ) : (
                      <ExternalLink className="h-4 w-4 me-2" />
                    )}
                    {locale === "ar" ? "بوابة CRM" : "CRM Portal"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setIsLoggedIn(false)
                      setRequests([])
                      setOverview(null)
                    }}
                  >
                    {locale === "ar" ? "تسجيل خروج" : "Sign Out"}
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard
                  icon={ClipboardList}
                  label={locale === "ar" ? "إجمالي الطلبات" : "Total Requests"}
                  value={overview?.total_requests ?? totalRequests}
                  color="bg-primary/10 text-primary"
                />
                <StatCard
                  icon={CircleDot}
                  label={locale === "ar" ? "طلبات نشطة" : "Active Requests"}
                  value={overview?.active_requests ?? activeRequests}
                  color="bg-blue-100 dark:bg-blue-950/30 text-blue-600"
                />
                <StatCard
                  icon={CheckCircle2}
                  label={locale === "ar" ? "مكتملة" : "Completed"}
                  value={overview?.completed_requests ?? completedRequests}
                  color="bg-green-100 dark:bg-green-950/30 text-green-600"
                />
              </div>

              {/* Filters */}
              <Card className="border-border/50">
                <CardContent className="p-4 lg:p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search */}
                    <div className="relative flex-1">
                      <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={locale === "ar" ? "بحث في الطلبات..." : "Search requests..."}
                        className="bg-background ps-10"
                      />
                    </div>
                    {/* Status Filter */}
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-w-[160px]"
                    >
                      <option value="all">{locale === "ar" ? "جميع الحالات" : "All Statuses"}</option>
                      <option value="pending">{locale === "ar" ? "قيد الانتظار" : "Pending"}</option>
                      <option value="in_progress">{locale === "ar" ? "قيد التنفيذ" : "In Progress"}</option>
                      <option value="scheduled">{locale === "ar" ? "مجدول" : "Scheduled"}</option>
                      <option value="completed">{locale === "ar" ? "مكتمل" : "Completed"}</option>
                      <option value="cancelled">{locale === "ar" ? "ملغي" : "Cancelled"}</option>
                    </select>
                  </div>
                </CardContent>
              </Card>

              {/* Requests List */}
              {filteredRequests.length === 0 ? (
                <div className="text-center py-16">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-40" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {locale === "ar" ? "لا توجد طلبات" : "No Requests Found"}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {statusFilter !== "all"
                      ? locale === "ar"
                        ? "لا توجد طلبات بهذه الحالة"
                        : "No requests match the selected filter"
                      : locale === "ar"
                        ? "لم يتم العثور على طلبات خدمة"
                        : "No service requests found"}
                  </p>
                  <Button asChild>
                    <Link href="/services/request">
                      <Wrench className="h-4 w-4 me-2" />
                      {locale === "ar" ? "طلب خدمة جديدة" : "Request a Service"}
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredRequests.map((req) => {
                    const sc = getStatusConfig(req.status)
                    const StatusIcon = sc.icon
                    return (
                      <Card key={req.request_number || req.id} className="border-border/50 hover:shadow-md transition-shadow">
                        <CardContent className="p-5 lg:p-6">
                          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                            {/* Main info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-bold text-foreground truncate">
                                  {req.request_number}
                                </h3>
                                <Badge
                                  className={cn(
                                    "px-3 py-1 text-xs font-semibold border-0 shrink-0",
                                    sc.bgColor,
                                    sc.textColor
                                  )}
                                >
                                  <StatusIcon className="h-3 w-3 me-1" />
                                  {locale === "ar" ? sc.labelAr : sc.labelEn}
                                </Badge>
                              </div>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <FileText className="h-3.5 w-3.5" />
                                  {req.form_name || req.service_type || "Service"}
                                </span>
                                {req.priority && (
                                  <Badge variant="secondary" className="text-xs">
                                    {req.priority}
                                  </Badge>
                                )}
                                {req.created_at && (
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-3.5 w-3.5" />
                                    {formatDate(req.created_at)}
                                  </span>
                                )}
                                {req.estimated_amount && (
                                  <span className="font-medium text-primary">
                                    AED {req.estimated_amount}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 shrink-0">
                              <Button variant="outline" size="sm" asChild>
                                <Link
                                  href={`/track?number=${req.request_number}&email=${encodeURIComponent(email)}`}
                                >
                                  <BarChart3 className="h-4 w-4 me-1" />
                                  {locale === "ar" ? "تتبع" : "Track"}
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}

              {/* New Request CTA */}
              <div className="text-center pt-4">
                <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/services/request">
                    <ArrowRight className="h-5 w-5 me-2" />
                    {locale === "ar" ? "طلب خدمة جديدة" : "Submit New Service Request"}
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
function PortalWithSuspense() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <PortalContent />
    </Suspense>
  )
}

export default function MyPortalPage() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <PortalWithSuspense />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </I18nProvider>
  )
}
