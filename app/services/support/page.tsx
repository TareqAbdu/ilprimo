"use client"

import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { 
  Wrench, 
  Clock, 
  FileText,
  HeadphonesIcon,
  Settings,
  ShieldCheck,
  ArrowRight,
  CheckCircle,
  Phone,
  MessageCircle
} from "lucide-react"

const supportServices = [
  {
    icon: Clock,
    titleEn: "24/7 Technical Support",
    titleAr: "دعم فني على مدار الساعة",
    descEn: "Round-the-clock support for emergencies and critical system issues. Our team is always ready to help.",
    descAr: "دعم على مدار الساعة للطوارئ ومشاكل النظام الحرجة. فريقنا جاهز دائماً للمساعدة.",
  },
  {
    icon: FileText,
    titleEn: "Annual Maintenance Contracts",
    titleAr: "عقود الصيانة السنوية",
    descEn: "Comprehensive AMC packages that include preventive maintenance, priority support, and parts replacement.",
    descAr: "باقات AMC شاملة تشمل الصيانة الوقائية والدعم ذو الأولوية واستبدال القطع.",
  },
  {
    icon: Settings,
    titleEn: "Preventive Maintenance",
    titleAr: "الصيانة الوقائية",
    descEn: "Regular system checkups and maintenance to prevent issues before they occur.",
    descAr: "فحوصات وصيانة منتظمة للنظام لمنع المشاكل قبل حدوثها.",
  },
  {
    icon: HeadphonesIcon,
    titleEn: "Remote Support",
    titleAr: "الدعم عن بعد",
    descEn: "Quick remote troubleshooting and configuration for software-related issues.",
    descAr: "استكشاف الأخطاء وإصلاحها والتهيئة عن بعد بسرعة للمشاكل المتعلقة بالبرمجيات.",
  },
  {
    icon: Wrench,
    titleEn: "On-Site Service",
    titleAr: "الخدمة في الموقع",
    descEn: "Professional on-site technicians for hardware repairs, installations, and upgrades.",
    descAr: "فنيون محترفون في الموقع لإصلاح الأجهزة والتركيبات والترقيات.",
  },
  {
    icon: ShieldCheck,
    titleEn: "System Upgrades",
    titleAr: "ترقيات النظام",
    descEn: "Keep your systems up-to-date with the latest firmware and software upgrades.",
    descAr: "حافظ على تحديث أنظمتك بأحدث البرامج الثابتة وترقيات البرمجيات.",
  },
]

const processSteps = [
  { en: "Free Site Survey", ar: "معاينة مجانية للموقع" },
  { en: "Technical Design", ar: "التصميم الفني" },
  { en: "Professional Installation", ar: "التركيب الاحترافي" },
  { en: "Programming & Setup", ar: "البرمجة والإعداد" },
  { en: "User Training", ar: "تدريب المستخدم" },
  { en: "Ongoing Support & AMC", ar: "الدعم المستمر وعقود الصيانة" },
]

export default function SupportPage() {
  const { locale, dir } = useI18n()

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-secondary/20" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
              {locale === "en" ? "Support & Maintenance" : "الدعم والصيانة"}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              {locale === "en" 
                ? "Always Here When You Need Us"
                : "دائماً هنا عندما تحتاجنا"
              }
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              {locale === "en"
                ? "Our dedicated support team ensures your systems run smoothly around the clock. From emergency response to preventive maintenance, we've got you covered."
                : "يضمن فريق الدعم المخصص لدينا تشغيل أنظمتك بسلاسة على مدار الساعة. من الاستجابة للطوارئ إلى الصيانة الوقائية، نحن نغطي كل شيء."
              }
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Link href="/contact">
                  {locale === "en" ? "Get Support" : "احصل على الدعم"}
                  <ArrowRight className={cn("w-4 h-4", dir === "rtl" && "rotate-180")} />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <a href="tel:048520012">
                  <Phone className="w-4 h-4" />
                  {locale === "en" ? "Call Now" : "اتصل الآن"}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {locale === "en" ? "Support Services" : "خدمات الدعم"}
            </h2>
            <p className="text-muted-foreground">
              {locale === "en"
                ? "Comprehensive support options to keep your systems running"
                : "خيارات دعم شاملة للحفاظ على تشغيل أنظمتك"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportServices.map((service, index) => (
              <div 
                key={index}
                className="p-8 bg-card rounded-2xl border border-border/50 hover:shadow-xl hover:border-accent/20 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {locale === "en" ? service.titleEn : service.titleAr}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {locale === "en" ? service.descEn : service.descAr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {locale === "en" ? "Our End-to-End Process" : "عمليتنا المتكاملة"}
            </h2>
            <p className="text-muted-foreground">
              {locale === "en"
                ? "From initial consultation to ongoing support, we manage every phase"
                : "من الاستشارة الأولية إلى الدعم المستمر، ندير كل مرحلة"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 p-6 bg-card rounded-xl border border-border/50"
              >
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {index + 1}
                </div>
                <span className="font-medium text-foreground">
                  {locale === "en" ? step.en : step.ar}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {locale === "en" ? "Need Support Right Now?" : "تحتاج دعم الآن؟"}
            </h2>
            <p className="text-primary-foreground/80 mb-8 leading-relaxed">
              {locale === "en"
                ? "Our support team is available 24/7 for emergencies and technical assistance."
                : "فريق الدعم لدينا متاح على مدار الساعة للطوارئ والمساعدة الفنية."
              }
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <a href="tel:048520012">
                  <Phone className="w-5 h-5" />
                  048520012
                </a>
              </Button>
              <Button 
                asChild 
                size="lg" 
                className="bg-background hover:bg-background/90 text-foreground"
              >
                <a href="https://wa.me/971523380226" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
