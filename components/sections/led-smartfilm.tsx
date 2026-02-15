"use client"

import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { 
  MonitorPlay, 
  Layers, 
  Building2, 
  Store,
  Presentation,
  Eye
} from "lucide-react"

const ledApplications = {
  indoor: [
    { en: "Offices & Boardrooms", ar: "المكاتب وغرف الاجتماعات" },
    { en: "Control Rooms", ar: "غرف التحكم" },
    { en: "Conference Rooms", ar: "قاعات المؤتمرات" },
    { en: "Retail Stores", ar: "المحلات التجارية" },
    { en: "Exhibitions", ar: "المعارض" },
  ],
  outdoor: [
    { en: "Building Facades", ar: "واجهات المباني" },
    { en: "Advertising Screens", ar: "شاشات الإعلانات" },
    { en: "Shopping Malls", ar: "مراكز التسوق" },
    { en: "Public Areas", ar: "المناطق العامة" },
  ],
  specialized: [
    { en: "Transparent LED", ar: "شاشات LED شفافة" },
    { en: "Curved LED Walls", ar: "جدران LED منحنية" },
    { en: "Custom Shapes", ar: "أشكال مخصصة" },
    { en: "Rental & Events", ar: "تأجير وفعاليات" },
  ]
}

const smartFilmFeatures = [
  { 
    icon: Eye, 
    title: { en: "Instant Privacy", ar: "خصوصية فورية" },
    desc: { en: "Switch from transparent to opaque instantly", ar: "تحويل من شفاف إلى معتم فوراً" }
  },
  { 
    icon: Presentation, 
    title: { en: "Projection Screen", ar: "شاشة عرض" },
    desc: { en: "Use as a projection surface when opaque", ar: "استخدم كسطح عرض عند التعتيم" }
  },
  { 
    icon: Building2, 
    title: { en: "Modern Design", ar: "تصميم عصري" },
    desc: { en: "Elegant look for offices and homes", ar: "مظهر أنيق للمكاتب والمنازل" }
  },
]

const smartFilmApplications = [
  { en: "Offices & Meeting Rooms", ar: "المكاتب وغرف الاجتماعات" },
  { en: "Clinics & Hospitals", ar: "العيادات والمستشفيات" },
  { en: "Banks", ar: "البنوك" },
  { en: "Villas & Apartments", ar: "الفلل والشقق" },
  { en: "Retail Windows", ar: "واجهات المحلات" },
]

export function LedSmartFilmSection() {
  const { t, dir, locale } = useI18n()

  return (
    <section id="led" className="py-24 bg-secondary/30" dir={dir}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {t("nav.led")}
          </span>
          <h2 className={cn(
            "text-3xl md:text-4xl font-bold text-foreground mb-4",
            locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
          )}>
            {locale === "en" ? "LED Displays & Smart Film Solutions" : "شاشات LED وحلول الزجاج الذكي"}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* LED Screens */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MonitorPlay className="w-6 h-6 text-primary" />
              </div>
              <h3 className={cn(
                "text-2xl font-semibold text-foreground",
                locale === "ar" ? "font-[var(--font-arabic)]" : ""
              )}>
                {locale === "en" ? "LED Display Systems" : "أنظمة شاشات LED"}
              </h3>
            </div>

            <p className="text-muted-foreground mb-8">
              {locale === "en"
                ? "We install LED screens suitable for all uses, whether indoors or outdoors. The screens are clear, have strong colors, and operate 24/7 without issues."
                : "نركّب شاشات LED تناسب كل الاستخدامات سواء داخل المباني أو خارجها. الشاشات تكون واضحة، ألوانها قوية، وتشتغل على مدار الساعة بدون مشاكل."
              }
            </p>

            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-card border border-border/50">
                <h4 className="font-semibold text-foreground mb-3">
                  {locale === "en" ? "Indoor Applications" : "التطبيقات الداخلية"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {ledApplications.indoor.map((app, i) => (
                    <span key={i} className="text-sm px-3 py-1 bg-muted rounded-full text-muted-foreground">
                      {app[locale]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-card border border-border/50">
                <h4 className="font-semibold text-foreground mb-3">
                  {locale === "en" ? "Outdoor Applications" : "التطبيقات الخارجية"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {ledApplications.outdoor.map((app, i) => (
                    <span key={i} className="text-sm px-3 py-1 bg-muted rounded-full text-muted-foreground">
                      {app[locale]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-card border border-border/50">
                <h4 className="font-semibold text-foreground mb-3">
                  {locale === "en" ? "Specialized Solutions" : "الحلول المتخصصة"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {ledApplications.specialized.map((app, i) => (
                    <span key={i} className="text-sm px-3 py-1 bg-primary/10 rounded-full text-primary">
                      {app[locale]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Smart Film */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Layers className="w-6 h-6 text-accent" />
              </div>
              <h3 className={cn(
                "text-2xl font-semibold text-foreground",
                locale === "ar" ? "font-[var(--font-arabic)]" : ""
              )}>
                {locale === "en" ? "Smart Film (Smart Glass)" : "السمارت فيلم (الزجاج الذكي)"}
              </h3>
            </div>

            <p className="text-muted-foreground mb-8">
              {locale === "en"
                ? "Smart Film is a smart film applied to glass, allowing you to control privacy easily. At the touch of a button, the glass turns from transparent to opaque, and vice versa."
                : "السمارت فيلم هو فيلم ذكي يتركّب على الزجاج، يخليك تتحكم بالخصوصية بسهولة. بضغطة زر، يتحوّل الزجاج من شفاف إلى معتم، والعكس."
              }
            </p>

            <div className="space-y-4 mb-8">
              {smartFilmFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title[locale]}</h4>
                    <p className="text-sm text-muted-foreground">{feature.desc[locale]}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
              <h4 className="font-semibold text-foreground mb-3">
                {locale === "en" ? "Ideal For" : "مثالي لـ"}
              </h4>
              <div className="flex flex-wrap gap-2">
                {smartFilmApplications.map((app, i) => (
                  <span key={i} className="text-sm px-3 py-1 bg-accent/20 rounded-full text-foreground">
                    {app[locale]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
