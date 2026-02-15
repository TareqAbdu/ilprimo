"use client"

import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight, Phone, MessageCircle } from "lucide-react"

export function CTASection() {
  const { locale, dir } = useI18n()

  return (
    <section className="py-24 lg:py-32 bg-background relative overflow-hidden" dir={dir}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(74,44,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(74,44,122,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
            {locale === "en" ? "Ready to Get Started?" : "هل أنت مستعد للبدء؟"}
          </span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            {locale === "en" 
              ? "Enhance Your Facility's Security & Connectivity"
              : "عزّز أمن وتواصل منشأتك"
            }
          </h2>
          
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            {locale === "en"
              ? "Get in touch with ILPRIMO For Tech today for a free consultation and site survey. Our team is ready to design the perfect solution for your needs."
              : "تواصل مع إل بريمو للتقنية اليوم للحصول على استشارة ومعاينة مجانية. فريقنا جاهز لتصميم الحل المثالي لاحتياجاتك."
            }
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base font-medium group"
            >
              <Link href="/contact">
                {locale === "en" ? "Request Free Site Survey" : "طلب معاينة مجانية"}
                <ArrowRight className={cn(
                  "w-4 h-4 transition-transform group-hover:translate-x-1",
                  dir === "rtl" && "rotate-180 group-hover:-translate-x-1"
                )} />
              </Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-base font-medium"
            >
              <a href="https://wa.me/971523380226" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                {locale === "en" ? "WhatsApp Consultation" : "استشارة واتساب"}
              </a>
            </Button>
          </div>

          {/* Contact info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-muted-foreground">
            <a 
              href="tel:048520012" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>048520012</span>
            </a>
            <a 
              href="tel:+971523380226" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>+971 52 338 0226</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
