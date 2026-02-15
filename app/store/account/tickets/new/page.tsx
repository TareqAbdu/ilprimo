"use client"

import React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { fetchTicketTypes, createTicket } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
  Ticket, 
  Send,
  Paperclip,
  ArrowLeft,
  Loader2,
} from "lucide-react"
import Link from "next/link"

export default function NewTicketPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, isAuthenticated, authLoading } = useStore()
  const { toast } = useToast()
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [ticketTypes, setTicketTypes] = useState<{ id: number; title: string }[]>([])
  const [loadingTypes, setLoadingTypes] = useState(true)
  const [formData, setFormData] = useState({
    subject: "",
    ticketTypeId: "",
    priority: "medium",
    orderNumber: searchParams.get("order") || "",
    message: ""
  })

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/store/auth/login?redirect=/store/account/tickets/new")
    }
  }, [authLoading, isAuthenticated, router])

  // Fetch ticket types from CRM
  useEffect(() => {
    const fallbackTypes = [
      { id: 1, title: "General Support" },
      { id: 2, title: "Orders" },
      { id: 3, title: "Technical Support" },
    ]
    async function loadTypes() {
      try {
        const result = await fetchTicketTypes()
        if (result.success && result.data) {
          // Handle both array and { ticket_types: [...] } response shapes
          let types = result.data
          if (!Array.isArray(types) && types.ticket_types) {
            types = types.ticket_types
          }
          if (Array.isArray(types) && types.length > 0) {
            setTicketTypes(types)
          } else {
            setTicketTypes(fallbackTypes)
          }
        } else {
          setTicketTypes(fallbackTypes)
        }
      } catch (error) {
        console.error("Failed to fetch ticket types:", error)
        setTicketTypes(fallbackTypes)
      } finally {
        setLoadingTypes(false)
      }
    }
    loadTypes()
  }, [])

  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
  if (!isAuthenticated || !user) return null
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.ticketTypeId) {
      toast({
        title: locale === "ar" ? "خطأ" : "Error",
        description: locale === "ar" ? "يرجى اختيار التصنيف" : "Please select a category",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)
    
    try {
      const result = await createTicket({
        subject: formData.subject,
        ticket_type_id: parseInt(formData.ticketTypeId),
        priority: formData.priority,
        message: formData.message,
        order_number: formData.orderNumber || undefined,
      })

      if (result.success) {
        toast({
          title: locale === "ar" ? "تم الإرسال" : "Ticket Submitted",
          description: locale === "ar" 
            ? "تم إنشاء تذكرة الدعم بنجاح. سنرد عليك قريباً."
            : "Your support ticket has been created. We'll get back to you soon.",
        })
        router.push("/store/account/tickets")
      } else {
        toast({
          title: locale === "ar" ? "خطأ" : "Error",
          description: result.message || (locale === "ar" ? "فشل إنشاء التذكرة" : "Failed to create ticket"),
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: locale === "ar" ? "خطأ" : "Error",
        description: locale === "ar" ? "فشل الاتصال بالخادم" : "Failed to connect to server",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const priorities = [
    { value: "low", label: locale === "ar" ? "منخفضة" : "Low" },
    { value: "medium", label: locale === "ar" ? "متوسطة" : "Medium" },
    { value: "high", label: locale === "ar" ? "عالية - عاجل" : "High - Urgent" }
  ]
  
  return (
    <>
      <PageHeader
        title={locale === "ar" ? "تذكرة جديدة" : "New Support Ticket"}
        subtitle={locale === "ar" 
          ? "أرسل طلب دعم جديد وسنرد عليك في أقرب وقت"
          : "Submit a new support request and we'll get back to you soon"
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: locale === "ar" ? "تذاكر الدعم" : "Support Tickets", href: "/store/account/tickets" },
          { label: locale === "ar" ? "تذكرة جديدة" : "New Ticket" },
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
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href="/store/account/tickets">
                          <ArrowLeft className="h-4 w-4" />
                        </Link>
                      </Button>
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Ticket className="h-5 w-5 text-primary" />
                          {locale === "ar" ? "إنشاء تذكرة جديدة" : "Create New Ticket"}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {locale === "ar" 
                            ? "يرجى تقديم أكبر قدر ممكن من التفاصيل"
                            : "Please provide as much detail as possible"
                          }
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label>{locale === "ar" ? "الموضوع" : "Subject"} *</Label>
                        <Input
                          value={formData.subject}
                          onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                          placeholder={locale === "ar" ? "وصف مختصر للمشكلة" : "Brief description of your issue"}
                          required
                        />
                      </div>
                      
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label>{locale === "ar" ? "التصنيف" : "Category"} *</Label>
                          {loadingTypes ? (
                            <div className="flex items-center gap-2 h-10 px-3 border rounded-md text-muted-foreground text-sm">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              {locale === "ar" ? "جاري التحميل..." : "Loading..."}
                            </div>
                          ) : (
                            <Select
                              value={formData.ticketTypeId}
                              onValueChange={(value) => setFormData(prev => ({ ...prev, ticketTypeId: value }))}
                              required
                            >
                              <SelectTrigger>
                                <SelectValue placeholder={locale === "ar" ? "اختر التصنيف" : "Select category"} />
                              </SelectTrigger>
                              <SelectContent>
                                {ticketTypes.map((type) => (
                                  <SelectItem key={type.id} value={String(type.id)}>
                                    {type.title}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        </div>
                        
                        <div className="space-y-2">
                          <Label>{locale === "ar" ? "الأولوية" : "Priority"}</Label>
                          <Select
                            value={formData.priority}
                            onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {priorities.map((p) => (
                                <SelectItem key={p.value} value={p.value}>
                                  {p.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>{locale === "ar" ? "رقم الطلب (اختياري)" : "Order Number (optional)"}</Label>
                        <Input
                          value={formData.orderNumber}
                          onChange={(e) => setFormData(prev => ({ ...prev, orderNumber: e.target.value }))}
                          placeholder="ORD-XXXXXX"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>{locale === "ar" ? "الرسالة" : "Message"} *</Label>
                        <Textarea
                          value={formData.message}
                          onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                          placeholder={locale === "ar" 
                            ? "اشرح مشكلتك بالتفصيل..."
                            : "Describe your issue in detail..."
                          }
                          rows={6}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>{locale === "ar" ? "المرفقات (اختياري)" : "Attachments (optional)"}</Label>
                        <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                          <Paperclip className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                          <p className="text-sm text-muted-foreground">
                            {locale === "ar" 
                              ? "اسحب وأفلت الملفات هنا أو انقر للتحميل"
                              : "Drag and drop files here or click to upload"
                            }
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {locale === "ar" 
                              ? "الحد الأقصى: 5 ملفات، 10 ميجابايت لكل ملف"
                              : "Max: 5 files, 10MB each"
                            }
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex gap-4 pt-4">
                        <Button type="submit" disabled={isSubmitting} className="flex-1 sm:flex-none">
                          {isSubmitting ? (
                            <span className="flex items-center gap-2">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              {locale === "ar" ? "جاري الإرسال..." : "Submitting..."}
                            </span>
                          ) : (
                            <>
                              <Send className="h-4 w-4 me-2" />
                              {locale === "ar" ? "إرسال التذكرة" : "Submit Ticket"}
                            </>
                          )}
                        </Button>
                        <Button type="button" variant="outline" asChild className="bg-transparent">
                          <Link href="/store/account/tickets">
                            {locale === "ar" ? "إلغاء" : "Cancel"}
                          </Link>
                        </Button>
                      </div>
                    </form>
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
