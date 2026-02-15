"use client"

import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { 
  Phone, 
  Cloud, 
  MessageSquare, 
  Video,
  Headphones,
  Globe
} from "lucide-react"

const offerings = [
  {
    icon: Phone,
    title: { en: "IP Telephony", ar: "هواتف IP" },
    desc: { 
      en: "Modern IP phone systems with HD audio quality and advanced features", 
      ar: "أنظمة هواتف IP حديثة بجودة صوت عالية الدقة وميزات متقدمة" 
    }
  },
  {
    icon: Cloud,
    title: { en: "Cloud PBX", ar: "سنترال سحابي" },
    desc: { 
      en: "Hosted PBX solutions that eliminate on-premise hardware costs", 
      ar: "حلول سنترال مستضافة تلغي تكاليف الأجهزة المحلية" 
    }
  },
  {
    icon: Globe,
    title: { en: "SIP Trunking", ar: "ربط SIP" },
    desc: { 
      en: "Cost-effective internet-based calling with scalable capacity", 
      ar: "مكالمات عبر الإنترنت فعالة من حيث التكلفة مع سعة قابلة للتوسع" 
    }
  },
  {
    icon: MessageSquare,
    title: { en: "Unified Communications", ar: "الاتصالات الموحدة" },
    desc: { 
      en: "Integrate voice, video, messaging, and collaboration tools", 
      ar: "دمج الصوت والفيديو والرسائل وأدوات التعاون" 
    }
  },
  {
    icon: Headphones,
    title: { en: "Softphones", ar: "هواتف برمجية" },
    desc: { 
      en: "Make and receive calls from any device, anywhere", 
      ar: "قم بإجراء واستقبال المكالمات من أي جهاز، في أي مكان" 
    }
  },
  {
    icon: Video,
    title: { en: "Video Conferencing", ar: "مؤتمرات الفيديو" },
    desc: { 
      en: "Seamless integration with video meeting platforms", 
      ar: "تكامل سلس مع منصات اجتماعات الفيديو" 
    }
  },
]

const benefits = [
  { en: "Reduced Costs", ar: "تكاليف مخفضة" },
  { en: "Scalable", ar: "قابل للتوسع" },
  { en: "Remote Ready", ar: "جاهز للعمل عن بعد" },
  { en: "Easy Management", ar: "إدارة سهلة" },
  { en: "HD Voice Quality", ar: "جودة صوت عالية" },
  { en: "24/7 Support", ar: "دعم 24/7" },
]

export function VoipSection() {
  const { t, dir, locale } = useI18n()

  return (
    <section id="voip" className="py-24 bg-background" dir={dir}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-highlight/20 text-foreground text-sm font-medium mb-4">
            {t("nav.voip")}
          </span>
          <h2 className={cn(
            "text-3xl md:text-4xl font-bold text-foreground mb-4",
            locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
          )}>
            {locale === "en" ? "Advanced VOIP & Unified Communications" : "حلول VOIP والاتصالات الموحدة المتقدمة"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {locale === "en"
              ? "Seamlessly connect your business with our advanced Voice over IP and Unified Communications solutions. We provide scalable, reliable, and cost-effective telephony systems."
              : "اربط عملك بسلاسة مع حلول الصوت عبر بروتوكول الإنترنت والاتصالات الموحدة المتقدمة لدينا. نقدم أنظمة هاتفية قابلة للتوسع وموثوقة وفعالة."
            }
          </p>
        </div>

        {/* Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {offerings.map((offering, index) => (
            <div 
              key={index}
              className={cn(
                "p-6 rounded-2xl bg-card border border-border/50",
                "transition-all duration-300 hover:shadow-lg hover:border-highlight/30 group"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                "bg-highlight/20 text-foreground group-hover:bg-primary group-hover:text-primary-foreground",
                "transition-colors duration-300"
              )}>
                <offering.icon className="w-6 h-6" />
              </div>
              <h3 className={cn(
                "text-lg font-semibold text-foreground mb-2",
                locale === "ar" ? "font-[var(--font-arabic)]" : ""
              )}>
                {offering.title[locale]}
              </h3>
              <p className="text-muted-foreground text-sm">
                {offering.desc[locale]}
              </p>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="p-8 rounded-2xl bg-primary text-primary-foreground text-center">
          <h3 className={cn(
            "text-2xl font-semibold mb-6",
            locale === "ar" ? "font-[var(--font-arabic)]" : ""
          )}>
            {locale === "en" ? "Why Choose Our VOIP Solutions?" : "لماذا تختار حلول VOIP لدينا؟"}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {benefits.map((benefit, index) => (
              <span 
                key={index}
                className="px-5 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground font-medium"
              >
                {benefit[locale]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
