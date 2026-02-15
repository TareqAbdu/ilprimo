"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { I18nProvider, useI18n } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { submitContact } from "@/lib/api"
import { 
  Phone, 
  Mail, 
  MapPin,
  MessageCircle,
  Clock,
  Send
} from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    titleEn: "Phone",
    titleAr: "الهاتف",
    valueEn: "048520012",
    valueAr: "048520012",
    href: "tel:048520012",
  },
  {
    icon: MessageCircle,
    titleEn: "Mobile / WhatsApp",
    titleAr: "الموبايل / واتساب",
    valueEn: "+971 52 338 0226",
    valueAr: "+971 52 338 0226",
    href: "https://wa.me/971523380226",
  },
  {
    icon: Mail,
    titleEn: "Email",
    titleAr: "البريد الإلكتروني",
    valueEn: "sales@ilprimotech.com",
    valueAr: "sales@ilprimotech.com",
    href: "mailto:sales@ilprimotech.com",
  },
  {
    icon: Clock,
    titleEn: "Working Hours",
    titleAr: "ساعات العمل",
    valueEn: "Sunday - Thursday: 9AM - 6PM",
    valueAr: "الأحد - الخميس: 9 صباحاً - 6 مساءً",
    href: null,
  },
]

function ContactContent() {
  const { locale, dir } = useI18n()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const result = await submitContact({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      })

      if (result.success) {
        setSubmitStatus({
          success: true,
          message: locale === "en"
            ? "Message sent successfully! We will contact you soon."
            : "تم إرسال الرسالة بنجاح! سنتواصل معك قريباً.",
        })
        setFormData({ name: "", email: "", phone: "", message: "" })
      } else {
        // Fallback to WhatsApp if API fails
        const whatsappMessage = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
        )
        window.open(`https://wa.me/971523380226?text=${whatsappMessage}`, "_blank")
        setSubmitStatus({
          success: true,
          message: locale === "en"
            ? "Redirected to WhatsApp. You can also reach us there."
            : "تم التحويل إلى واتساب. يمكنك التواصل معنا هناك أيضاً.",
        })
      }
    } catch {
      // Fallback to WhatsApp on error
      const whatsappMessage = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
      )
      window.open(`https://wa.me/971523380226?text=${whatsappMessage}`, "_blank")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-secondary/20" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
              {locale === "en" ? "Contact Us" : "اتصل بنا"}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              {locale === "en" 
                ? "Get in Touch With Our Team"
                : "تواصل مع فريقنا"
              }
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {locale === "en"
                ? "Ready to enhance your facility's security and connectivity? Contact us today for a free consultation and site survey."
                : "جاهز لتعزيز أمن وتواصل منشأتك؟ تواصل معنا اليوم للحصول على استشارة ومعاينة مجانية."
              }
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
                {locale === "en" ? "Contact Information" : "معلومات التواصل"}
              </h2>
              
              <div className="space-y-6 mb-10">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {locale === "en" ? item.titleEn : item.titleAr}
                      </p>
                      {item.href ? (
                        <a 
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-foreground font-medium hover:text-primary transition-colors"
                        >
                          {locale === "en" ? item.valueEn : item.valueAr}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium">
                          {locale === "en" ? item.valueEn : item.valueAr}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-4">
                <Button 
                  asChild 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <a href="https://wa.me/971523380226" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-5 h-5" />
                    {locale === "en" ? "WhatsApp Us" : "راسلنا على واتساب"}
                  </a>
                </Button>
                <Button 
                  asChild 
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  <a href="tel:048520012">
                    <Phone className="w-5 h-5" />
                    {locale === "en" ? "Call Now" : "اتصل الآن"}
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card p-8 lg:p-10 rounded-2xl border border-border/50">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {locale === "en" ? "Send Us a Message" : "أرسل لنا رسالة"}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    {locale === "en" ? "Your Name" : "اسمك"}
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={locale === "en" ? "Enter your name" : "أدخل اسمك"}
                    required
                    className="bg-background"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    {locale === "en" ? "Email Address" : "البريد الإلكتروني"}
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={locale === "en" ? "Enter your email" : "أدخل بريدك الإلكتروني"}
                    required
                    className="bg-background"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    {locale === "en" ? "Phone Number" : "رقم الهاتف"}
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={locale === "en" ? "Enter your phone number" : "أدخل رقم هاتفك"}
                    required
                    className="bg-background"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    {locale === "en" ? "Your Message" : "رسالتك"}
                  </label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={locale === "en" ? "How can we help you?" : "كيف يمكننا مساعدتك؟"}
                    required
                    rows={5}
                    className="bg-background resize-none"
                  />
                </div>

                {submitStatus && (
                  <div className={cn(
                    "p-4 rounded-lg text-sm font-medium",
                    submitStatus.success ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                  )}>
                    {submitStatus.message}
                  </div>
                )}
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      {locale === "en" ? "Sending..." : "جاري الإرسال..."}
                    </span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {locale === "en" ? "Send Message" : "إرسال الرسالة"}
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {locale === "en" ? "Serving All of UAE" : "نخدم جميع أنحاء الإمارات"}
            </h2>
            <p className="text-muted-foreground">
              {locale === "en"
                ? "Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain"
                : "دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة، وأم القيوين"
              }
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function ContactPage() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <ContactContent />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </I18nProvider>
  )
}
