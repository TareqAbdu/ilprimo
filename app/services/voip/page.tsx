"use client"

import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { 
  Phone, 
  Cloud, 
  Users,
  Headphones,
  MessageSquare,
  ArrowRight,
  CheckCircle
} from "lucide-react"

const voipServices = [
  {
    icon: Phone,
    titleEn: "IP Telephony",
    titleAr: "هواتف IP",
    descEn: "Modern IP phone systems with advanced features like call routing, voicemail, and conference calling.",
    descAr: "أنظمة هواتف IP حديثة مع ميزات متقدمة مثل توجيه المكالمات والبريد الصوتي والمكالمات الجماعية.",
  },
  {
    icon: Cloud,
    titleEn: "Cloud PBX",
    titleAr: "السنترال السحابي",
    descEn: "Hosted PBX solutions that eliminate hardware costs and provide flexibility for remote teams.",
    descAr: "حلول سنترال مستضافة تلغي تكاليف الأجهزة وتوفر المرونة للفرق العاملة عن بعد.",
  },
  {
    icon: MessageSquare,
    titleEn: "SIP Trunking",
    titleAr: "ربط SIP",
    descEn: "Cost-effective SIP trunk services for seamless integration with existing phone systems.",
    descAr: "خدمات ربط SIP فعالة من حيث التكلفة للتكامل السلس مع أنظمة الهاتف الحالية.",
  },
  {
    icon: Users,
    titleEn: "Unified Communications",
    titleAr: "الاتصالات الموحدة",
    descEn: "Integrated voice, video, messaging, and collaboration tools for enhanced productivity.",
    descAr: "أدوات صوت وفيديو ورسائل وتعاون متكاملة لتعزيز الإنتاجية.",
  },
  {
    icon: Headphones,
    titleEn: "Contact Center Solutions",
    titleAr: "حلول مراكز الاتصال",
    descEn: "Professional call center systems with IVR, queue management, and analytics.",
    descAr: "أنظمة مراكز اتصال احترافية مع IVR وإدارة قوائم الانتظار والتحليلات.",
  },
]

const features = [
  { en: "Crystal Clear Voice Quality", ar: "جودة صوت واضحة" },
  { en: "Seamless Integration", ar: "تكامل سلس" },
  { en: "Cost-Effective Solutions", ar: "حلول فعالة من حيث التكلفة" },
  { en: "24/7 Technical Support", ar: "دعم فني على مدار الساعة" },
]

export default function VoipPage() {
  const { locale, dir } = useI18n()

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-highlight/10 via-background to-secondary/20" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-highlight/20 text-highlight-foreground text-sm font-semibold mb-6">
                {locale === "en" ? "VOIP Solutions" : "حلول VOIP"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                {locale === "en" 
                  ? "Advanced Business Communications"
                  : "اتصالات أعمال متقدمة"
                }
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "Transform your business communications with cutting-edge IP telephony, cloud PBX, and unified communications solutions designed for modern enterprises."
                  : "حوّل اتصالات عملك بأحدث هواتف IP والسنترال السحابي وحلول الاتصالات الموحدة المصممة للمؤسسات الحديثة."
                }
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  asChild 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Link href="/contact">
                    {locale === "en" ? "Get Free Consultation" : "احصل على استشارة مجانية"}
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
                  src="/images/services/voip-system.jpg"
                  alt="VOIP Solutions"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold">HD</div>
                <div className="text-sm opacity-80">{locale === "en" ? "Voice Quality" : "جودة صوت"}</div>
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
              {locale === "en" ? "VOIP Services" : "خدمات VOIP"}
            </h2>
            <p className="text-muted-foreground">
              {locale === "en"
                ? "Complete voice and communication solutions for businesses"
                : "حلول صوت واتصالات كاملة للشركات"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {voipServices.map((service, index) => (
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
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <Phone className="w-24 h-24 text-primary mx-auto mb-6" />
                  <p className="text-xl font-semibold text-foreground">
                    {locale === "en" ? "Modern Communication Solutions" : "حلول اتصالات حديثة"}
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {locale === "en" ? "Why Choose Our VOIP Solutions?" : "لماذا تختار حلول VOIP لدينا؟"}
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "We provide enterprise-grade VOIP solutions that reduce costs, increase flexibility, and improve collaboration. Our systems integrate seamlessly with your existing infrastructure."
                  : "نقدم حلول VOIP على مستوى المؤسسات تقلل التكاليف وتزيد المرونة وتحسن التعاون. أنظمتنا تتكامل بسلاسة مع بنيتك التحتية الحالية."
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
                  {locale === "en" ? "Request a Demo" : "اطلب عرضاً توضيحياً"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
