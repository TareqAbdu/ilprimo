"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { fetchService, type ApiServiceDetail } from "@/lib/api"
import { ArrowRight, CheckCircle, Loader2 } from "lucide-react"
import { SkeletonHero } from "@/components/preloader"

function safeArray(val: any): string[] {
  if (Array.isArray(val)) return val
  if (typeof val === 'string') {
    try { const parsed = JSON.parse(val); return Array.isArray(parsed) ? parsed : [] } catch { return [] }
  }
  return []
}

export default function ServiceDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const { locale, dir } = useI18n()
  const [service, setService] = useState<(ApiServiceDetail & { content_en?: string; content_ar?: string; features_en?: string[]; features_ar?: string[] }) | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const data = await fetchService(slug, locale)
      if (data) {
        data.features = safeArray(data.features)
      }
      setService(data as any)
      setLoading(false)
    }
    if (slug) load()
  }, [slug, locale])

  if (loading) {
    return (
      <div dir={dir}>
        <SkeletonHero />
        <div className="animate-pulse py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="h-6 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-5/6" />
              <div className="h-4 bg-muted rounded w-2/3" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          {locale === "en" ? "Service Not Found" : "الخدمة غير موجودة"}
        </h1>
        <Button asChild variant="outline">
          <Link href="/services">{locale === "en" ? "Back to Services" : "العودة للخدمات"}</Link>
        </Button>
      </div>
    )
  }

  const features = safeArray(service.features)

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/20" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                {service.title}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                {service.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/contact">
                    {locale === "en" ? "Get Free Survey" : "احصل على معاينة مجانية"}
                    <ArrowRight className={cn("w-4 h-4", dir === "rtl" && "rotate-180")} />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
                  <a href="https://wa.me/971523380226" target="_blank" rel="noopener noreferrer">
                    {locale === "en" ? "WhatsApp Us" : "واتساب"}
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                {service.image ? (
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                ) : (
                  <Image src="/images/services/cctv-monitoring.jpg" alt={service.title} fill className="object-cover" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      {service.content && (
        <section className="py-20 lg:py-28 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto prose prose-lg dark:prose-invert" dangerouslySetInnerHTML={{ __html: service.content }} />
          </div>
        </section>
      )}

      {/* Features Section */}
      {features.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                  {service.image ? (
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  ) : (
                    <Image src="/images/services/access-control.jpg" alt={service.title} fill className="object-cover" />
                  )}
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  {locale === "en" ? `Why Choose Our ${service.title}?` : `لماذا تختار ${service.title}؟`}
                </h2>
                <div className="space-y-4 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/services/request">
                    {locale === "en" ? "Request a Consultation" : "اطلب استشارة"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
