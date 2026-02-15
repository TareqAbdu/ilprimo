"use client"

import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { 
  Wrench, 
  Clock, 
  FileCheck, 
  HeartPulse,
  RefreshCw,
  Shield
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    icon: Wrench,
    title: { en: "Preventive Maintenance", ar: "صيانة وقائية" },
    desc: { 
      en: "Regular system checks and maintenance to prevent issues before they occur", 
      ar: "فحوصات وصيانة منتظمة للنظام لمنع المشاكل قبل حدوثها" 
    }
  },
  {
    icon: Clock,
    title: { en: "24/7 Emergency Support", ar: "دعم طوارئ 24/7" },
    desc: { 
      en: "Round-the-clock support for critical system failures and emergencies", 
      ar: "دعم على مدار الساعة لأعطال النظام الحرجة وحالات الطوارئ" 
    }
  },
  {
    icon: FileCheck,
    title: { en: "SLA-Based Response", ar: "استجابة بناءً على SLA" },
    desc: { 
      en: "Guaranteed response times based on your service level agreement", 
      ar: "أوقات استجابة مضمونة بناءً على اتفاقية مستوى الخدمة الخاصة بك" 
    }
  },
  {
    icon: HeartPulse,
    title: { en: "System Health Checks", ar: "فحوصات صحة النظام" },
    desc: { 
      en: "Comprehensive diagnostics to ensure optimal system performance", 
      ar: "تشخيصات شاملة لضمان الأداء الأمثل للنظام" 
    }
  },
  {
    icon: RefreshCw,
    title: { en: "Software Updates", ar: "تحديثات البرامج" },
    desc: { 
      en: "Keep your systems current with the latest firmware and software", 
      ar: "حافظ على أنظمتك محدثة بأحدث البرامج الثابتة والتطبيقات" 
    }
  },
  {
    icon: Shield,
    title: { en: "Security Patches", ar: "تصحيحات الأمان" },
    desc: { 
      en: "Timely security updates to protect against vulnerabilities", 
      ar: "تحديثات أمان في الوقت المناسب للحماية من الثغرات" 
    }
  },
]

export function SupportSection() {
  const { t, dir, locale } = useI18n()

  return (
    <section id="support" className="py-24 bg-background" dir={dir}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {t("nav.support")}
          </span>
          <h2 className={cn(
            "text-3xl md:text-4xl font-bold text-foreground mb-4",
            locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
          )}>
            {locale === "en" ? "Reliable Support & Annual Maintenance Contracts" : "دعم موثوق وعقود صيانة سنوية (AMC)"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {locale === "en"
              ? "Keep your critical ELV and security systems running at peak performance with our comprehensive support and maintenance services. We offer tailored Annual Maintenance Contracts (AMC) to ensure system longevity and minimize downtime."
              : "حافظ على تشغيل أنظمة ELV والأمن الحيوية الخاصة بك بأقصى أداء من خلال خدمات الدعم والصيانة الشاملة لدينا. نقدم عقود صيانة سنوية (AMC) مصممة خصيصاً لضمان طول عمر النظام وتقليل وقت التوقف."
            }
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <div 
              key={index}
              className={cn(
                "p-6 rounded-2xl bg-card border border-border/50",
                "transition-all duration-300 hover:shadow-lg hover:border-primary/20 group"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
                "transition-colors duration-300"
              )}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className={cn(
                "text-lg font-semibold text-foreground mb-2",
                locale === "ar" ? "font-[var(--font-arabic)]" : ""
              )}>
                {service.title[locale]}
              </h3>
              <p className="text-muted-foreground text-sm">
                {service.desc[locale]}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="#contact">
              {locale === "en" ? "Request AMC Quote" : "طلب عرض سعر AMC"}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
