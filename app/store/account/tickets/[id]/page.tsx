"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import { cn } from "@/lib/utils"
import { 
  Ticket, 
  ArrowLeft,
  Send,
  Clock,
  User,
  Headphones,
  CheckCircle,
  XCircle
} from "lucide-react"
import { mockTickets, type SupportTicket } from "../page"

interface Message {
  id: string
  sender: "user" | "support"
  senderName: string
  message: string
  timestamp: string
}

const mockMessages: Message[] = [
  {
    id: "1",
    sender: "user",
    senderName: "Ahmed Ali",
    message: "I placed an order 5 days ago but haven't received it yet. The tracking shows it's stuck in processing. Order number is ORD-2024-001.",
    timestamp: "2024-01-15 10:30 AM"
  },
  {
    id: "2",
    sender: "support",
    senderName: "Support Team",
    message: "Thank you for reaching out. We apologize for the delay. We're looking into your order status and will update you shortly.",
    timestamp: "2024-01-15 11:45 AM"
  },
  {
    id: "3",
    sender: "support",
    senderName: "Support Team",
    message: "We've checked with our logistics team. Your order is being prepared for shipment and will be dispatched within 24 hours. You'll receive a tracking number via SMS.",
    timestamp: "2024-01-16 09:15 AM"
  }
]

export default function TicketViewPage() {
  const params = useParams()
  const id = params.id as string
  const { locale, t } = useI18n()
  const router = useRouter()
  const { user, authLoading } = useStore()
  
  const [newMessage, setNewMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [isSending, setIsSending] = useState(false)
  
  // Find the ticket or create a mock one
  const ticket: SupportTicket = mockTickets.find(t => t.id === id) || {
    id: id,
    subject: "New Support Ticket",
    subjectAr: "تذكرة دعم جديدة",
    category: "other",
    status: "open",
    priority: "medium",
    createdAt: new Date().toISOString().split("T")[0],
    updatedAt: new Date().toISOString().split("T")[0],
    messages: 1
  }
  
  useEffect(() => {
    if (!authLoading && !user) {
      router.push(`/store/auth/login?redirect=/store/account/tickets/${id}`)
    }
  }, [authLoading, user, router, id])
  
  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
  if (!user) return null
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return
    
    setIsSending(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      senderName: user.name,
      message: newMessage,
      timestamp: new Date().toLocaleString()
    }
    
    setMessages(prev => [...prev, newMsg])
    setNewMessage("")
    setIsSending(false)
  }
  
  const getStatusBadge = (status: SupportTicket["status"]) => {
    const styles = {
      open: "bg-blue-100 text-blue-700 border-blue-200",
      "in-progress": "bg-amber-100 text-amber-700 border-amber-200",
      resolved: "bg-green-100 text-green-700 border-green-200",
      closed: "bg-muted text-muted-foreground border-border"
    }
    const labels = {
      open: locale === "ar" ? "مفتوح" : "Open",
      "in-progress": locale === "ar" ? "قيد المعالجة" : "In Progress",
      resolved: locale === "ar" ? "تم الحل" : "Resolved",
      closed: locale === "ar" ? "مغلق" : "Closed"
    }
    return (
      <Badge variant="outline" className={cn("font-medium", styles[status])}>
        {labels[status]}
      </Badge>
    )
  }
  
  const getPriorityBadge = (priority: SupportTicket["priority"]) => {
    const styles = {
      low: "bg-muted text-muted-foreground",
      medium: "bg-amber-100 text-amber-700",
      high: "bg-red-100 text-red-700"
    }
    const labels = {
      low: locale === "ar" ? "منخفضة" : "Low",
      medium: locale === "ar" ? "متوسطة" : "Medium",
      high: locale === "ar" ? "عالية" : "High"
    }
    return (
      <Badge variant="secondary" className={cn("font-medium", styles[priority])}>
        {labels[priority]}
      </Badge>
    )
  }
  
  const getCategoryLabel = (category: SupportTicket["category"]) => {
    const labels = {
      order: locale === "ar" ? "الطلبات" : "Orders",
      product: locale === "ar" ? "المنتجات" : "Products",
      payment: locale === "ar" ? "الدفع" : "Payment",
      technical: locale === "ar" ? "الدعم الفني" : "Technical",
      other: locale === "ar" ? "أخرى" : "Other"
    }
    return labels[category]
  }
  
  const canReply = ticket.status !== "closed"
  
  return (
    <>
      <PageHeader
        title={`${locale === "ar" ? "تذكرة" : "Ticket"} #${id}`}
        subtitle={locale === "ar" ? ticket.subjectAr : ticket.subject}
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: locale === "ar" ? "تذاكر الدعم" : "Support Tickets", href: "/store/account/tickets" },
          { label: `#${id}` },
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
                {/* Ticket Info */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" asChild>
                          <Link href="/store/account/tickets">
                            <ArrowLeft className="h-4 w-4" />
                          </Link>
                        </Button>
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <Ticket className="h-5 w-5 text-primary" />
                            {locale === "ar" ? ticket.subjectAr : ticket.subject}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground mt-1 font-mono">
                            {id}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ps-12 sm:ps-0">
                        {getStatusBadge(ticket.status)}
                        {getPriorityBadge(ticket.priority)}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">{locale === "ar" ? "التصنيف" : "Category"}</span>
                        <p className="font-medium">{getCategoryLabel(ticket.category)}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">{locale === "ar" ? "تاريخ الإنشاء" : "Created"}</span>
                        <p className="font-medium flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {ticket.createdAt}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">{locale === "ar" ? "آخر تحديث" : "Last Updated"}</span>
                        <p className="font-medium flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {ticket.updatedAt}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Messages */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-base">
                      {locale === "ar" ? "المحادثة" : "Conversation"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={cn(
                          "flex gap-3",
                          msg.sender === "user" && "flex-row-reverse"
                        )}
                      >
                        <Avatar className="h-10 w-10 shrink-0">
                          <AvatarFallback className={cn(
                            msg.sender === "support" 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-accent text-accent-foreground"
                          )}>
                            {msg.sender === "support" ? (
                              <Headphones className="h-5 w-5" />
                            ) : (
                              <User className="h-5 w-5" />
                            )}
                          </AvatarFallback>
                        </Avatar>
                        <div className={cn(
                          "flex-1 max-w-[80%]",
                          msg.sender === "user" && "text-end"
                        )}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={cn(
                              "font-medium text-sm",
                              msg.sender === "user" && "order-last"
                            )}>
                              {msg.senderName}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {msg.timestamp}
                            </span>
                          </div>
                          <div className={cn(
                            "rounded-2xl px-4 py-3 inline-block text-start",
                            msg.sender === "support" 
                              ? "bg-muted" 
                              : "bg-primary text-primary-foreground"
                          )}>
                            <p className="text-sm whitespace-pre-wrap">{msg.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {ticket.status === "resolved" && (
                      <div className="flex items-center justify-center gap-2 py-4 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">
                          {locale === "ar" ? "تم حل هذه التذكرة" : "This ticket has been resolved"}
                        </span>
                      </div>
                    )}
                    
                    {ticket.status === "closed" && (
                      <div className="flex items-center justify-center gap-2 py-4 text-muted-foreground">
                        <XCircle className="h-5 w-5" />
                        <span className="font-medium">
                          {locale === "ar" ? "تم إغلاق هذه التذكرة" : "This ticket has been closed"}
                        </span>
                      </div>
                    )}
                  </CardContent>
                  
                  {canReply && (
                    <>
                      <Separator />
                      <CardContent className="pt-4">
                        <form onSubmit={handleSendMessage} className="space-y-4">
                          <Textarea
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder={locale === "ar" ? "اكتب ردك هنا..." : "Type your reply here..."}
                            rows={3}
                          />
                          <div className="flex justify-end">
                            <Button type="submit" disabled={isSending || !newMessage.trim()}>
                              {isSending ? (
                                <span className="flex items-center gap-2">
                                  <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                  {locale === "ar" ? "جاري الإرسال..." : "Sending..."}
                                </span>
                              ) : (
                                <>
                                  <Send className="h-4 w-4 me-2" />
                                  {locale === "ar" ? "إرسال الرد" : "Send Reply"}
                                </>
                              )}
                            </Button>
                          </div>
                        </form>
                      </CardContent>
                    </>
                  )}
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
