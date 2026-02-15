"use client"

import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { 
  Camera, 
  Brain, 
  Fingerprint, 
  Car,
  Shield,
  MonitorPlay,
  ArrowRight,
  CheckCircle
} from "lucide-react"

const securityServices = [
  {
    icon: Camera,
    titleEn: "CCTV Surveillance",
    titleAr: "كاميرات المراقبة CCTV",
    descEn: "High-definition IP cameras with night vision, wide dynamic range, and remote monitoring capabilities for 24/7 property protection.",
    descAr: "كاميرات IP عالية الدقة مع رؤية ليلية ومدى ديناميكي واسع وإمكانيات المراقبة عن بعد لحماية الممتلكات على مدار الساعة.",
  },
  {
    icon: Brain,
    titleEn: "AI Video Analytics",
    titleAr: "تحليلات الفيديو بالذكاء الاصطناعي",
    descEn: "Intelligent video analysis for intrusion detection, people counting, facial recognition, and behavior analysis.",
    descAr: "تحليل فيديو ذكي للكشف عن التسلل، عد الأشخاص، التعرف على الوجوه، وتحليل السلوك.",
  },
  {
    icon: Fingerprint,
    titleEn: "Access Control Systems",
    titleAr: "أنظمة التحكم في الدخول",
    descEn: "Biometric readers, card access, turnstiles, and integrated door controllers for secure premises management.",
    descAr: "قارئات بيومترية، بطاقات دخول، بوابات دوارة، وأجهزة تحكم في الأبواب متكاملة لإدارة آمنة للمنشآت.",
  },
  {
    icon: Car,
    titleEn: "ANPR Systems",
    titleAr: "أنظمة قراءة لوحات السيارات",
    descEn: "Automatic Number Plate Recognition for parking management, vehicle tracking, and security checkpoints.",
    descAr: "التعرف التلقائي على لوحات السيارات لإدارة المواقف، تتبع المركبات، ونقاط التفتيش الأمنية.",
  },
  {
    icon: MonitorPlay,
    titleEn: "Video Management (VMS)",
    titleAr: "إدارة الفيديو (VMS)",
    descEn: "Centralized video management systems for recording, playback, and live monitoring across multiple locations.",
    descAr: "أنظمة إدارة فيديو مركزية للتسجيل والتشغيل والمراقبة الحية عبر مواقع متعددة.",
  },
  {
    icon: Shield,
    titleEn: "Intrusion Detection",
    titleAr: "كشف التسلل",
    descEn: "Motion sensors, perimeter protection, and alarm systems integrated with your security infrastructure.",
    descAr: "مستشعرات الحركة، حماية المحيط، وأنظمة الإنذار المتكاملة مع البنية التحتية الأمنية الخاصة بك.",
  },
]

const features = [
  { en: "SIRA-Compliant Installations", ar: "تركيبات متوافقة مع SIRA" },
  { en: "24/7 Remote Monitoring", ar: "مراقبة عن بعد على مدار الساعة" },
  { en: "Professional System Design", ar: "تصميم نظام احترافي" },
  { en: "Annual Maintenance Contracts", ar: "عقود صيانة سنوية" },
]

export default function SecurityPage() {
  const { locale, dir } = useI18n()

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/20" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                {locale === "en" ? "Security Systems" : "أنظمة الأمن"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                {locale === "en" 
                  ? "Advanced Security Solutions"
                  : "حلول أمنية متقدمة"
                }
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "Protect your property with cutting-edge CCTV surveillance, AI-powered analytics, biometric access control, and intelligent video management systems designed for 24/7 protection."
                  : "احمِ ممتلكاتك بأحدث كاميرات المراقبة، تحليلات الذكاء الاصطناعي، التحكم البيومتري في الدخول، وأنظمة إدارة الفيديو الذكية المصممة للحماية على مدار الساعة."
                }
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  asChild 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Link href="/contact">
                    {locale === "en" ? "Get Free Survey" : "احصل على معاينة مجانية"}
                    <ArrowRight className={cn("w-4 h-4", dir === "rtl" && "rotate-180")} />
                  </Link>
                </Button>
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  <a href="https://wa.me/971523380226" target="_blank" rel="noopener noreferrer">
                    {locale === "en" ? "WhatsApp Us" : "واتساب"}
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/services/cctv-monitoring.jpg"
                  alt="Security Systems"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold">SIRA</div>
                <div className="text-sm opacity-80">{locale === "en" ? "Certified" : "معتمد"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {locale === "en" ? "Our Security Services" : "خدماتنا الأمنية"}
            </h2>
            <p className="text-muted-foreground">
              {locale === "en"
                ? "Comprehensive security solutions tailored to your specific requirements"
                : "حلول أمنية شاملة مصممة وفقاً لمتطلباتك الخاصة"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityServices.map((service, index) => (
              <div 
                key={index}
                className="p-8 bg-card rounded-2xl border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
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

      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="/images/services/access-control.jpg"
                  alt="Access Control"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {locale === "en" ? "Why Choose Our Security Solutions?" : "لماذا تختار حلولنا الأمنية؟"}
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "We deliver end-to-end security solutions that meet the highest standards and local regulations. Our team of certified professionals ensures your systems are properly designed, installed, and maintained."
                  : "نقدم حلولاً أمنية متكاملة تلبي أعلى المعايير واللوائح المحلية. يضمن فريقنا من المحترفين المعتمدين تصميم وتركيب وصيانة أنظمتك بشكل صحيح."
                }
              </p>
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">
                      {locale === "en" ? feature.en : feature.ar}
                    </span>
                  </div>
                ))}
              </div>
              <Button 
                asChild 
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Link href="/contact">
                  {locale === "en" ? "Request a Consultation" : "اطلب استشارة"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
