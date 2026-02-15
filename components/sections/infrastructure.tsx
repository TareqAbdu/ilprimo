"use client"

import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { 
  Cable, 
  Cpu, 
  Wifi, 
  Shield,
  Server,
  Zap
} from "lucide-react"

const cablingTypes = [
  {
    name: "CAT6",
    speed: "1 Gbps",
    desc: { 
      en: "Ideal for general office networks and VOIP systems", 
      ar: "مثالي لشبكات المكاتب العامة وأنظمة VOIP" 
    }
  },
  {
    name: "CAT6A",
    speed: "10 Gbps",
    desc: { 
      en: "Enhanced performance with superior noise protection", 
      ar: "أداء محسّن مع حماية فائقة من الضوضاء" 
    }
  },
  {
    name: "CAT7",
    speed: "10 Gbps",
    desc: { 
      en: "Professional-grade for high-density environments", 
      ar: "درجة احترافية للبيئات عالية الكثافة" 
    }
  },
  {
    name: "CAT8",
    speed: "25/40 Gbps",
    desc: { 
      en: "Next-gen for server rooms, maximum bandwidth", 
      ar: "الجيل القادم لغرف السيرفرات، أقصى نطاق ترددي" 
    }
  },
]

const fiberTypes = [
  {
    name: { en: "Single Mode (SMF)", ar: "أحادي النمط (SMF)" },
    distance: "100+ km",
    desc: { 
      en: "Long-distance transmission, ideal for campus backbone", 
      ar: "نقل طويل المسافة، مثالي للعمود الفقري للحرم" 
    }
  },
  {
    name: { en: "Multi-Mode (MMF)", ar: "متعدد الأنماط (MMF)" },
    distance: "Up to 550m",
    desc: { 
      en: "Cost-effective for building backbone, supports 10G/40G/100G", 
      ar: "فعال من حيث التكلفة للعمود الفقري للمبنى، يدعم 10G/40G/100G" 
    }
  },
]

const networkFeatures = [
  {
    icon: Server,
    title: { en: "Network Switches", ar: "محولات الشبكة" },
    desc: { en: "Managed/unmanaged, PoE/PoE+ for IP devices", ar: "مُدارة/غير مُدارة، PoE/PoE+ لأجهزة IP" }
  },
  {
    icon: Zap,
    title: { en: "PoE Systems", ar: "أنظمة PoE" },
    desc: { en: "PoE (15.4W), PoE+ (30W), PoE++ (up to 90W)", ar: "PoE (15.4 واط)، PoE+ (30 واط)، PoE++ (حتى 90 واط)" }
  },
  {
    icon: Wifi,
    title: { en: "Enterprise WiFi", ar: "واي فاي للمؤسسات" },
    desc: { en: "WiFi 6 (802.11ax), mesh configurations", ar: "واي فاي 6 (802.11ax)، تكوينات شبكية" }
  },
  {
    icon: Shield,
    title: { en: "Network Security", ar: "أمن الشبكة" },
    desc: { en: "Firewalls, UTM, VLANs, IDS/IPS", ar: "جدران حماية، UTM، VLANs، IDS/IPS" }
  },
]

export function InfrastructureSection() {
  const { t, dir, locale } = useI18n()

  return (
    <section id="infrastructure" className="py-24 bg-secondary/30" dir={dir}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            {t("nav.infrastructure")}
          </span>
          <h2 className={cn(
            "text-3xl md:text-4xl font-bold text-foreground mb-4",
            locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
          )}>
            {locale === "en" ? "ELV Infrastructure & Network Solutions" : "البنية التحتية ELV وحلول الشبكات"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {locale === "en"
              ? "Build a robust, future-ready technology infrastructure with our comprehensive structured cabling and networking solutions."
              : "ابنِ بنية تحتية تكنولوجية قوية وجاهزة للمستقبل مع حلولنا الشاملة للتمديدات والشبكات."
            }
          </p>
        </div>

        {/* Structured Cabling */}
        <div className="mb-16">
          <h3 className={cn(
            "text-2xl font-semibold text-foreground mb-8 flex items-center gap-3",
            locale === "ar" ? "font-[var(--font-arabic)]" : ""
          )}>
            <Cable className="w-6 h-6 text-primary" />
            {locale === "en" ? "Structured Cabling" : "التمديدات المنظمة"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cablingTypes.map((type, index) => (
              <div 
                key={index}
                className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-2xl font-bold text-primary">{type.name}</span>
                </div>
                <div className="text-accent font-semibold mb-3">{type.speed}</div>
                <p className="text-muted-foreground text-sm">{type.desc[locale]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fiber Optic */}
        <div className="mb-16">
          <h3 className={cn(
            "text-2xl font-semibold text-foreground mb-8 flex items-center gap-3",
            locale === "ar" ? "font-[var(--font-arabic)]" : ""
          )}>
            <Cpu className="w-6 h-6 text-accent" />
            {locale === "en" ? "Fiber Optic Solutions" : "حلول الألياف الضوئية"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fiberTypes.map((type, index) => (
              <div 
                key={index}
                className="p-6 rounded-xl bg-card border border-border/50 hover:border-accent/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-semibold text-foreground">{type.name[locale]}</span>
                  <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {type.distance}
                  </span>
                </div>
                <p className="text-muted-foreground">{type.desc[locale]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Network Infrastructure */}
        <div>
          <h3 className={cn(
            "text-2xl font-semibold text-foreground mb-8",
            locale === "ar" ? "font-[var(--font-arabic)]" : ""
          )}>
            {locale === "en" ? "Network Infrastructure" : "البنية التحتية للشبكات"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {networkFeatures.map((feature, index) => (
              <div 
                key={index}
                className="p-6 rounded-xl bg-card border border-border/50 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{feature.title[locale]}</h4>
                <p className="text-muted-foreground text-sm">{feature.desc[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
