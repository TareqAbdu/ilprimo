"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import { cn } from "@/lib/utils"
import { 
  Ticket, 
  Plus, 
  Search,
  Eye,
  Clock,
  MessageSquare
} from "lucide-react"

export interface SupportTicket {
  id: string
  subject: string
  subjectAr: string
  category: "order" | "product" | "payment" | "technical" | "other"
  status: "open" | "in-progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high"
  createdAt: string
  updatedAt: string
  messages: number
}

export const mockTickets: SupportTicket[] = [
  {
    id: "TKT-2024-001",
    subject: "Order not received",
    subjectAr: "لم استلم الطلب",
    category: "order",
    status: "in-progress",
    priority: "high",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-16",
    messages: 3
  },
  {
    id: "TKT-2024-002",
    subject: "Product warranty question",
    subjectAr: "سؤال عن ضمان المنتج",
    category: "product",
    status: "open",
    priority: "medium",
    createdAt: "2024-01-14",
    updatedAt: "2024-01-14",
    messages: 1
  },
  {
    id: "TKT-2024-003",
    subject: "Refund request",
    subjectAr: "طلب استرداد",
    category: "payment",
    status: "resolved",
    priority: "medium",
    createdAt: "2024-01-10",
    updatedAt: "2024-01-12",
    messages: 5
  },
  {
    id: "TKT-2024-004",
    subject: "Technical support for CCTV setup",
    subjectAr: "دعم فني لإعداد الكاميرات",
    category: "technical",
    status: "closed",
    priority: "low",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-08",
    messages: 8
  }
]

export default function TicketsPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const { user, authLoading } = useStore()
  
  const [tickets] = useState<SupportTicket[]>(mockTickets)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/store/auth/login?redirect=/store/account/tickets")
    }
  }, [authLoading, user, router])

  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
  if (!user) return null
  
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
  
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ticket.subjectAr.includes(searchQuery) ||
                          ticket.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter
    return matchesSearch && matchesStatus
  })
  
  return (
    <>
      <PageHeader
        title={locale === "ar" ? "تذاكر الدعم" : "Support Tickets"}
        subtitle={locale === "ar" 
          ? "إدارة طلبات الدعم والاستفسارات"
          : "Manage your support requests and inquiries"
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: locale === "ar" ? "تذاكر الدعم" : "Support Tickets" },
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
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <CardTitle className="flex items-center gap-2">
                        <Ticket className="h-5 w-5 text-primary" />
                        {locale === "ar" ? "تذاكري" : "My Tickets"}
                      </CardTitle>
                      <Button asChild>
                        <Link href="/store/account/tickets/new">
                          <Plus className="h-4 w-4 me-2" />
                          {locale === "ar" ? "تذكرة جديدة" : "New Ticket"}
                        </Link>
                      </Button>
                    </div>
                    
                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                      <div className="relative flex-1">
                        <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder={locale === "ar" ? "بحث في التذاكر..." : "Search tickets..."}
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="ps-10"
                        />
                      </div>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-full sm:w-[180px]">
                          <SelectValue placeholder={locale === "ar" ? "الحالة" : "Status"} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">{locale === "ar" ? "الكل" : "All"}</SelectItem>
                          <SelectItem value="open">{locale === "ar" ? "مفتوح" : "Open"}</SelectItem>
                          <SelectItem value="in-progress">{locale === "ar" ? "قيد المعالجة" : "In Progress"}</SelectItem>
                          <SelectItem value="resolved">{locale === "ar" ? "تم الحل" : "Resolved"}</SelectItem>
                          <SelectItem value="closed">{locale === "ar" ? "مغلق" : "Closed"}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {filteredTickets.length === 0 ? (
                      <div className="text-center py-12">
                        <Ticket className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">
                          {locale === "ar" ? "لا توجد تذاكر" : "No tickets found"}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {locale === "ar" 
                            ? "لم تقم بإنشاء أي تذكرة دعم بعد"
                            : "You haven't created any support tickets yet"
                          }
                        </p>
                        <Button asChild>
                          <Link href="/store/account/tickets/new">
                            <Plus className="h-4 w-4 me-2" />
                            {locale === "ar" ? "إنشاء تذكرة" : "Create Ticket"}
                          </Link>
                        </Button>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>{locale === "ar" ? "رقم التذكرة" : "Ticket ID"}</TableHead>
                              <TableHead>{locale === "ar" ? "الموضوع" : "Subject"}</TableHead>
                              <TableHead>{locale === "ar" ? "التصنيف" : "Category"}</TableHead>
                              <TableHead>{locale === "ar" ? "الحالة" : "Status"}</TableHead>
                              <TableHead>{locale === "ar" ? "الأولوية" : "Priority"}</TableHead>
                              <TableHead>{locale === "ar" ? "آخر تحديث" : "Last Updated"}</TableHead>
                              <TableHead className="text-end">{locale === "ar" ? "إجراء" : "Action"}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {filteredTickets.map((ticket) => (
                              <TableRow key={ticket.id} className="hover:bg-muted/50">
                                <TableCell className="font-mono text-sm">
                                  {ticket.id}
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium">
                                      {locale === "ar" ? ticket.subjectAr : ticket.subject}
                                    </span>
                                    {ticket.messages > 1 && (
                                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <MessageSquare className="h-3 w-3" />
                                        {ticket.messages}
                                      </span>
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell>{getCategoryLabel(ticket.category)}</TableCell>
                                <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                                <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    {ticket.updatedAt}
                                  </div>
                                </TableCell>
                                <TableCell className="text-end">
                                  <Button variant="ghost" size="sm" asChild>
                                    <Link href={`/store/account/tickets/${ticket.id}`}>
                                      <Eye className="h-4 w-4 me-1" />
                                      {locale === "ar" ? "عرض" : "View"}
                                    </Link>
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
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
