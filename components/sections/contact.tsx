"use client"

import React from "react"

import { useState } from "react"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send,
  MessageCircle
} from "lucide-react"

const emirates = [
  { en: "Dubai", ar: "دبي" },
  { en: "Abu Dhabi", ar: "أبوظبي" },
  { en: "Sharjah", ar: "الشارقة" },
  { en: "Ajman", ar: "عجمان" },
  { en: "Ras Al Khaimah", ar: "رأس الخيمة" },
  { en: "Fujairah", ar: "الفجيرة" },
  { en: "Umm Al Quwain", ar: "أم القيوين" },
]

export function ContactSection() {
  const { t, dir, locale } = useI18n()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-background relative" dir={dir}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            {t("nav.contact")}
          </span>
          <h2 className={cn(
            "text-3xl md:text-4xl font-bold text-foreground mb-4",
            locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
          )}>
            {t("contact.title")}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {t("contact.cta")}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div>
            <h3 className={cn(
              "text-2xl font-semibold text-foreground mb-8",
              locale === "ar" ? "font-[var(--font-arabic)]" : ""
            )}>
              {t("footer.contact")}
            </h3>

            <div className="space-y-6 mb-10">
              {/* Phone */}
              <a 
                href="tel:048520012"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Phone className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("contact.phone")}</p>
                  <p className="text-lg font-semibold text-foreground">048520012</p>
                </div>
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/971523380226"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-accent/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                  <MessageCircle className="w-5 h-5 text-accent group-hover:text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("contact.mobile")}</p>
                  <p className="text-lg font-semibold text-foreground">0523380226</p>
                </div>
              </a>

              {/* Email */}
              <a 
                href="mailto:sales@ilprimotech.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Mail className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t("contact.email")}</p>
                  <p className="text-lg font-semibold text-foreground">sales@ilprimotech.com</p>
                </div>
              </a>
            </div>

            {/* Service Areas */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-accent" />
                <h4 className="font-semibold text-foreground">{t("areas.title")}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {emirates.map((emirate, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                  >
                    {emirate[locale]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 rounded-2xl bg-card border border-border/50">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {locale === "en" ? "Message Sent!" : "تم إرسال الرسالة!"}
                </h3>
                <p className="text-muted-foreground">
                  {locale === "en" 
                    ? "We'll get back to you as soon as possible."
                    : "سنتواصل معك في أقرب وقت ممكن."
                  }
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    {t("contact.form.name")}
                  </label>
                  <Input
                    id="name"
                    name="name"
                    required
                    className="bg-background"
                    dir={dir}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    {t("contact.form.email")}
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="bg-background"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    {t("contact.form.phone")}
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="bg-background"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    {t("contact.form.message")}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="bg-background resize-none"
                    dir={dir}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      {locale === "en" ? "Sending..." : "جارٍ الإرسال..."}
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      {t("contact.form.submit")}
                    </span>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
