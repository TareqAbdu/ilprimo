"use client"

import { useState, useEffect } from "react"
import { useI18n } from "@/lib/i18n"
import { fetchServices } from "@/lib/api"
import { cn } from "@/lib/utils"
import { 
  Shield, 
  Network, 
  Phone, 
  MonitorPlay,
  Wrench,
  ArrowRight
} from "lucide-react"
import Link from "next/link"

const defaultServices = [
  {
    icon: Shield,
    titleEn: "Security Systems",
    titleAr: "أنظمة الأمن",
    descEn: "CCTV surveillance, AI analytics, biometric access control, ANPR, and intelligent video management systems.",
    descAr: "مراقبة CCTV، تحليلات AI، التحكم في الدخول بالقياسات الحيوية، ANPR، وأنظمة إدارة الفيديو الذكية.",
    href: "/services/security",
    color: "group-hover:bg-primary group-hover:text-primary-foreground",
    bgColor: "bg-primary/10 text-primary",
  },
  {
    icon: Network,
    titleEn: "Infrastructure & ELV",
    titleAr: "البنية التحتية و ELV",
    descEn: "Structured cabling, fiber optic networks, PoE systems, and scalable infrastructure for modern buildings.",
    descAr: "تمديدات منظمة، شبكات ألياف ضوئية، أنظمة PoE، وبنية تحتية قابلة للتوسع للمباني الحديثة.",
    href: "/services/infrastructure",
    color: "group-hover:bg-accent group-hover:text-accent-foreground",
    bgColor: "bg-accent/10 text-accent",
  },
  {
    icon: Phone,
    titleEn: "VOIP Solutions",
    titleAr: "حلول VOIP",
    descEn: "IP telephony, cloud PBX, SIP trunking, and unified communications for seamless business connectivity.",
    descAr: "هواتف IP، سنترال سحابي، ربط SIP، واتصالات موحدة لاتصال سلس للأعمال.",
    href: "/services/voip",
    color: "group-hover:bg-highlight group-hover:text-foreground",
    bgColor: "bg-highlight/10 text-highlight-foreground",
  },
  {
    icon: MonitorPlay,
    titleEn: "LED & Smart Film",
    titleAr: "شاشات LED والزجاج الذكي",
    descEn: "Indoor/outdoor LED screens and Smart Film for instant privacy and modern aesthetics.",
    descAr: "شاشات LED داخلية/خارجية وسمارت فيلم للخصوصية الفورية والمظهر العصري.",
    href: "/services/led-smartfilm",
    color: "group-hover:bg-primary group-hover:text-primary-foreground",
    bgColor: "bg-primary/10 text-primary",
  },
  {
    icon: Wrench,
    titleEn: "Support & Maintenance",
    titleAr: "الدعم والصيانة",
    descEn: "24/7 technical support, annual maintenance contracts (AMC), and professional troubleshooting.",
    descAr: "دعم فني على مدار الساعة، عقود صيانة سنوية (AMC)، وحلول المشاكل الاحترافية.",
    href: "/services/support",
    color: "group-hover:bg-accent group-hover:text-accent-foreground",
    bgColor: "bg-accent/10 text-accent",
  },
]

export function ServicesSection() {
  const { locale, dir } = useI18n()

  const [dynamicServices, setDynamicServices] = useState<typeof defaultServices | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchServices(locale).then((apiServices) => {
      if (apiServices.length > 0) {
        // Map icons from existing services by index or use default
        const iconMap: Record<string, any> = {
          'fas fa-shield-alt': Shield,
          'fas fa-network-wired': Network,
          'fas fa-phone': Phone,
          'fas fa-tv': MonitorPlay,
          'fas fa-wrench': Wrench,
        }
        setDynamicServices(apiServices.map((s, i) => ({
          icon: defaultServices[i]?.icon || Shield,
          titleEn: s.title,
          titleAr: s.title,
          descEn: s.description || "",
          descAr: s.description || "",
          href: `/services/${s.slug}`,
          color: defaultServices[i]?.color || "group-hover:bg-primary group-hover:text-primary-foreground",
          bgColor: defaultServices[i]?.bgColor || "bg-primary/10 text-primary",
        })))
      }
    }).catch((err) => {
      console.warn("Services API failed, using fallback:", err)
    }).finally(() => {
      setLoading(false)
    })
  }, [locale])

  const servicesList = dynamicServices || defaultServices

  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary/30" dir={dir}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            {locale === "en" ? "Our Services" : "خدماتنا"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            {locale === "en" ? "Comprehensive ELV & Security Solutions" : "حلول ELV والأمن الشاملة"}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {locale === "en" 
              ? "From security systems to smart infrastructure, we deliver end-to-end solutions tailored to your needs."
              : "من أنظمة الأمن إلى البنية التحتية الذكية، نقدم حلولاً متكاملة مصممة وفقاً لاحتياجاتك."
            }
          </p>
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="relative h-full p-8 rounded-2xl bg-card border border-border/50 animate-pulse">
                <div className="w-16 h-16 rounded-xl bg-muted mb-6" />
                <div className="h-6 bg-muted rounded w-3/4 mb-3" />
                <div className="space-y-2 mb-6">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-5/6" />
                </div>
                <div className="h-4 bg-muted rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesList.map((service, index) => (
            <Link 
              key={index}
              href={service.href}
              className="group block"
            >
              <div className={cn(
                "relative h-full p-8 rounded-2xl bg-card border border-border/50",
                "transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10",
                "hover:border-primary/30 hover:-translate-y-2"
              )}>
                {/* Icon */}
                <div className={cn(
                  "w-16 h-16 rounded-xl flex items-center justify-center mb-6",
                  "transition-all duration-500",
                  service.bgColor,
                  service.color
                )}>
                  <service.icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {locale === "en" ? service.titleEn : service.titleAr}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {locale === "en" ? service.descEn : service.descAr}
                </p>

                {/* Arrow */}
                <div className={cn(
                  "inline-flex items-center gap-2 text-primary font-semibold text-sm",
                  "transition-all duration-300 group-hover:gap-3"
                )}>
                  <span>{locale === "en" ? "Learn More" : "اعرف المزيد"}</span>
                  <ArrowRight className={cn(
                    "w-4 h-4 transition-transform group-hover:translate-x-1",
                    dir === "rtl" && "rotate-180 group-hover:-translate-x-1"
                  )} />
                </div>
              </div>
            </Link>
          ))}
        </div>
        )}

        {/* Stats Bar */}
        <div className="mt-20 lg:mt-24 p-8 lg:p-10 rounded-3xl bg-primary text-primary-foreground">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">7</div>
              <div className="text-sm text-primary-foreground/80">
                {locale === "en" ? "Emirates Covered" : "إمارات مغطاة"}
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">24/7</div>
              <div className="text-sm text-primary-foreground/80">
                {locale === "en" ? "Support Available" : "دعم متوفر"}
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">SIRA</div>
              <div className="text-sm text-primary-foreground/80">
                {locale === "en" ? "Certified" : "معتمد"}
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">100%</div>
              <div className="text-sm text-primary-foreground/80">
                {locale === "en" ? "End-to-End" : "متكامل"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
