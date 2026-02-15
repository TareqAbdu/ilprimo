"use client"

import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { 
  Camera, 
  Scan, 
  Car, 
  MonitorDot,
  Users,
  AlertTriangle,
  Fingerprint,
  MapPin
} from "lucide-react"

const features = [
  {
    icon: Camera,
    title: { en: "CCTV Surveillance", ar: "مراقبة CCTV" },
    desc: { 
      en: "4K/8MP cameras with comprehensive coverage and intelligent threat detection", 
      ar: "كاميرات 4K/8MP مع تغطية شاملة واكتشاف ذكي للتهديدات" 
    }
  },
  {
    icon: Scan,
    title: { en: "AI Video Analytics", ar: "تحليلات الفيديو بالذكاء الاصطناعي" },
    desc: { 
      en: "People counting, intrusion detection, face recognition, behavior analysis", 
      ar: "عد الأشخاص، اكتشاف التسلل، التعرف على الوجه، تحليل السلوك" 
    }
  },
  {
    icon: Fingerprint,
    title: { en: "Access Control", ar: "التحكم في الدخول" },
    desc: { 
      en: "Biometric, RFID, mobile access with time & attendance integration", 
      ar: "القياسات الحيوية، RFID، الوصول عبر الجوال مع تكامل الحضور والانصراف" 
    }
  },
  {
    icon: Car,
    title: { en: "ANPR & Parking", ar: "ANPR والمواقف" },
    desc: { 
      en: "Automatic number plate recognition, barrier gates, parking guidance", 
      ar: "التعرف التلقائي على لوحات الأرقام، بوابات حاجزة، إرشاد المواقف" 
    }
  },
  {
    icon: MonitorDot,
    title: { en: "Central Monitoring", ar: "المراقبة المركزية" },
    desc: { 
      en: "Unified platform, multi-site management, real-time alerts, video wall support", 
      ar: "منصة موحدة، إدارة متعددة المواقع، تنبيهات في الوقت الفعلي، دعم جدار الفيديو" 
    }
  },
  {
    icon: AlertTriangle,
    title: { en: "Perimeter Protection", ar: "حماية المحيط" },
    desc: { 
      en: "Thermal cameras, intrusion detection sensors, intelligent perimeter security", 
      ar: "كاميرات حرارية، أجهزة استشعار اكتشاف التسلل، أمن محيط ذكي" 
    }
  },
]

const capabilities = [
  { en: "People Counting", ar: "عد الأشخاص" },
  { en: "Intrusion Detection", ar: "اكتشاف التسلل" },
  { en: "Loitering Detection", ar: "اكتشاف التسكع" },
  { en: "Line Crossing", ar: "عبور الخط" },
  { en: "Object Detection", ar: "اكتشاف الأشياء" },
  { en: "Heat Mapping", ar: "رسم الخرائط الحرارية" },
  { en: "Face Recognition", ar: "التعرف على الوجه" },
  { en: "Behavior Analysis", ar: "تحليل السلوك" },
]

export function SecuritySystemsSection() {
  const { t, dir, locale } = useI18n()

  return (
    <section id="security" className="py-24 bg-background" dir={dir}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {t("nav.security")}
          </span>
          <h2 className={cn(
            "text-3xl md:text-4xl font-bold text-foreground mb-4",
            locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
          )}>
            {locale === "en" ? "Advanced Security Systems for UAE Facilities" : "أنظمة أمن متقدمة للمنشآت في الإمارات"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {locale === "en"
              ? "Protect your assets, people, and operations with ILPRIMO For Tech's comprehensive security solutions. Our SIRA-approved installations ensure your security infrastructure meets the highest standards."
              : "احمِ أصولك، موظفيك، وعملياتك مع حلول الأمن الشاملة من إل بريمو للتقنية. تركيباتنا المعتمدة من SIRA تضمن بناء البنية التحتية الأمنية بأعلى المعايير."
            }
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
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
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className={cn(
                "text-lg font-semibold text-foreground mb-2",
                locale === "ar" ? "font-[var(--font-arabic)]" : ""
              )}>
                {feature.title[locale]}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.desc[locale]}
              </p>
            </div>
          ))}
        </div>

        {/* AI Capabilities */}
        <div className="p-8 rounded-2xl bg-secondary/50 border border-border/50">
          <h3 className={cn(
            "text-xl font-semibold text-foreground mb-6 text-center",
            locale === "ar" ? "font-[var(--font-arabic)]" : ""
          )}>
            {locale === "en" ? "AI-Powered Video Analytics Capabilities" : "قدرات تحليلات الفيديو المدعومة بالذكاء الاصطناعي"}
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {capabilities.map((cap, index) => (
              <span 
                key={index}
                className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
              >
                {cap[locale]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
