"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useI18n } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { fetchServices, type ApiService } from "@/lib/api"
import { ArrowRight, Phone, Shield, Network, PhoneCall, Tv, Wrench } from "lucide-react"
import { Preloader, SkeletonGrid } from "@/components/preloader"

const iconMap: { [key: string]: any } = {
  "fas fa-shield-alt": Shield,
  "fas fa-network-wired": Network,
  "fas fa-phone": PhoneCall,
  "fas fa-tv": Tv,
  "fas fa-wrench": Wrench,
}

// Fallback data when API is unavailable
const fallbackServices: ApiService[] = [
  { id: 1, title: "Security Systems", slug: "security", description: "CCTV surveillance, AI analytics, biometric access control, ANPR, and intelligent video management systems.", icon: "fas fa-shield-alt", image: "/images/services/security.jpg" },
  { id: 2, title: "Infrastructure & ELV", slug: "infrastructure", description: "Structured cabling, fiber optic networks, PoE systems, and scalable infrastructure for modern buildings.", icon: "fas fa-network-wired", image: "/images/services/infrastructure.jpg" },
  { id: 3, title: "VOIP Solutions", slug: "voip", description: "IP telephony, cloud PBX, SIP trunking, and unified communications for seamless business connectivity.", icon: "fas fa-phone", image: "/images/services/voip.jpg" },
  { id: 4, title: "LED & Smart Film", slug: "led-smartfilm", description: "Indoor/outdoor LED screens and Smart Film for instant privacy and modern aesthetics.", icon: "fas fa-tv", image: "/images/services/led.jpg" },
  { id: 5, title: "Support & Maintenance", slug: "support", description: "24/7 technical support, annual maintenance contracts (AMC), and professional troubleshooting.", icon: "fas fa-wrench", image: "/images/services/support.jpg" },
]

export default function ServicesPage() {
  const { locale, t } = useI18n()
  const isRTL = locale === "ar"
  const [services, setServices] = useState<ApiService[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchServices(locale).then((data) => {
      if (data.length > 0) {
        setServices(data)
      } else {
        setServices(fallbackServices)
      }
    }).catch((err) => {
      console.warn("Services API failed, using fallback:", err)
      setServices(fallbackServices)
    }).finally(() => {
      setLoading(false)
    })
  }, [locale])

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary/95 to-primary/90 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              {locale === "ar" ? "خدماتنا المتخصصة" : "Our Professional Services"}
            </h1>
            <p className="text-xl text-primary-foreground/80 mb-8">
              {locale === "ar"
                ? "حلول تقنية وأمنية شاملة مصممة لتلبية احتياجات عملك"
                : "Comprehensive technology and security solutions designed for your business needs"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/contact">
                  <Phone className="h-5 w-5 me-2" />
                  {locale === "ar" ? "احصل على استشارة مجانية" : "Get Free Consultation"}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link href="/services/request">
                  {locale === "ar" ? "طلب خدمة" : "Request a Service"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {locale === "ar" ? "ما نقدمه" : "What We Offer"}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {locale === "ar"
                ? "اختر الخدمة المناسبة واكتشف كيف يمكننا مساعدتك"
                : "Choose the right service and discover how we can help you"}
            </p>
          </div>

          {loading ? (
            <SkeletonGrid count={6} columns={3} />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const IconComponent = service.icon ? (iconMap[service.icon] || Shield) : Shield
                return (
                  <Link key={service.id} href={`/services/${service.slug}`}>
                    <Card className="group h-full overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                      {service.image && (
                        <div className="relative aspect-video overflow-hidden">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                        </div>
                      )}
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                            <IconComponent className="h-5 w-5" />
                          </div>
                          <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{service.description}</p>
                        <div className="flex items-center text-primary text-sm font-medium">
                          {locale === "ar" ? "اكتشف المزيد" : "Learn More"}
                          <ArrowRight className={cn("h-4 w-4 ms-1 group-hover:translate-x-1 transition-transform", isRTL && "rotate-180 group-hover:-translate-x-1")} />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              {locale === "ar" ? "هل تحتاج حلاً مخصصاً؟" : "Need a Custom Solution?"}
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              {locale === "ar"
                ? "تواصل معنا اليوم للحصول على استشارة مجانية وعرض أسعار مخصص"
                : "Contact us today for a free consultation and customized quote"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/contact">
                  {locale === "ar" ? "تواصل معنا" : "Contact Us"}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="tel:+97143210082">
                  <Phone className="h-5 w-5 me-2" />
                  +971 4 321 0082
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
