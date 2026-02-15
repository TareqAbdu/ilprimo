"use client"

import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { 
  Network, 
  Cable, 
  Wifi,
  Server,
  Router,
  ArrowRight,
  CheckCircle
} from "lucide-react"

const infrastructureServices = [
  {
    icon: Cable,
    titleEn: "Structured Cabling",
    titleAr: "التمديدات المنظمة",
    descEn: "Cat6, Cat6A, and Cat7 cabling solutions with proper cable management and testing for reliable data transmission.",
    descAr: "حلول تمديدات Cat6 و Cat6A و Cat7 مع إدارة وفحص الكابلات بشكل صحيح لنقل بيانات موثوق.",
  },
  {
    icon: Network,
    titleEn: "Fiber Optic Networks",
    titleAr: "شبكات الألياف الضوئية",
    descEn: "Single-mode and multi-mode fiber installation for high-speed, long-distance data transmission.",
    descAr: "تركيب ألياف أحادية ومتعددة الوضع لنقل البيانات عالية السرعة لمسافات طويلة.",
  },
  {
    icon: Wifi,
    titleEn: "Wireless Solutions",
    titleAr: "الحلول اللاسلكية",
    descEn: "Enterprise-grade Wi-Fi design, deployment, and management for seamless wireless coverage.",
    descAr: "تصميم ونشر وإدارة شبكات Wi-Fi على مستوى المؤسسات لتغطية لاسلكية سلسة.",
  },
  {
    icon: Server,
    titleEn: "Data Center Solutions",
    titleAr: "حلول مراكز البيانات",
    descEn: "Server room setup, rack installation, and infrastructure management for critical IT environments.",
    descAr: "إعداد غرف الخوادم، تركيب الرفوف، وإدارة البنية التحتية لبيئات تكنولوجيا المعلومات الحرجة.",
  },
  {
    icon: Router,
    titleEn: "Network Design",
    titleAr: "تصميم الشبكات",
    descEn: "Complete network architecture planning, implementation, and optimization for businesses of all sizes.",
    descAr: "تخطيط وتنفيذ وتحسين بنية الشبكات الكاملة للشركات من جميع الأحجام.",
  },
]

const features = [
  { en: "TIA/EIA Standards Compliant", ar: "متوافق مع معايير TIA/EIA" },
  { en: "Future-Ready Infrastructure", ar: "بنية تحتية جاهزة للمستقبل" },
  { en: "Comprehensive Testing & Certification", ar: "فحص وشهادات شاملة" },
  { en: "Scalable Solutions", ar: "حلول قابلة للتوسع" },
]

export default function InfrastructurePage() {
  const { locale, dir } = useI18n()

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-secondary/20" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
                {locale === "en" ? "Infrastructure & ELV" : "البنية التحتية و ELV"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                {locale === "en" 
                  ? "Professional Network Infrastructure"
                  : "بنية تحتية للشبكات احترافية"
                }
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "Build the foundation of your connected building with professional structured cabling, fiber optic networks, and scalable infrastructure designed for today's demands and future growth."
                  : "ابنِ أساس مبناك المتصل بتمديدات منظمة احترافية، شبكات ألياف ضوئية، وبنية تحتية قابلة للتوسع مصممة لمتطلبات اليوم والنمو المستقبلي."
                }
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  asChild 
                  size="lg" 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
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
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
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
                  src="/images/services/fiber-optic.jpg"
                  alt="Network Infrastructure"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold">100%</div>
                <div className="text-sm opacity-80">{locale === "en" ? "Tested & Certified" : "مفحوص ومعتمد"}</div>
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
              {locale === "en" ? "Infrastructure Services" : "خدمات البنية التحتية"}
            </h2>
            <p className="text-muted-foreground">
              {locale === "en"
                ? "Complete networking and cabling solutions for modern buildings"
                : "حلول شبكات وتمديدات كاملة للمباني الحديثة"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {infrastructureServices.map((service, index) => (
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

      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {locale === "en" ? "Built for the Future" : "مبنية للمستقبل"}
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "Our infrastructure solutions are designed with scalability in mind. We use industry-standard materials and follow best practices to ensure your network can grow with your business."
                  : "حلول البنية التحتية لدينا مصممة مع وضع قابلية التوسع في الاعتبار. نستخدم مواد معيارية ونتبع أفضل الممارسات لضمان نمو شبكتك مع عملك."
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
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Link href="/contact">
                  {locale === "en" ? "Request a Consultation" : "اطلب استشارة"}
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="/images/slider/network-infrastructure.jpg"
                  alt="Server Room"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
