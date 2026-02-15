"use client"

import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { 
  MonitorPlay, 
  Tv, 
  GalleryHorizontalEnd,
  Eye,
  Layers,
  ArrowRight,
  CheckCircle
} from "lucide-react"

const ledServices = [
  {
    icon: MonitorPlay,
    titleEn: "Indoor LED Screens",
    titleAr: "شاشات LED داخلية",
    descEn: "High-resolution indoor LED displays for lobbies, meeting rooms, and commercial spaces.",
    descAr: "شاشات LED داخلية عالية الدقة للردهات وغرف الاجتماعات والمساحات التجارية.",
  },
  {
    icon: Tv,
    titleEn: "Outdoor LED Displays",
    titleAr: "شاشات LED خارجية",
    descEn: "Weather-resistant outdoor LED screens for advertising, events, and public information.",
    descAr: "شاشات LED خارجية مقاومة للطقس للإعلانات والفعاليات والمعلومات العامة.",
  },
  {
    icon: GalleryHorizontalEnd,
    titleEn: "Video Walls",
    titleAr: "جدران الفيديو",
    descEn: "Seamless video wall solutions for control rooms, retail displays, and corporate environments.",
    descAr: "حلول جدران فيديو سلسة لغرف التحكم وشاشات التجزئة وبيئات الشركات.",
  },
  {
    icon: Eye,
    titleEn: "Smart Film (PDLC)",
    titleAr: "الزجاج الذكي (PDLC)",
    descEn: "Switchable privacy glass that transforms from transparent to opaque with a simple switch.",
    descAr: "زجاج خصوصية قابل للتحويل يتحول من شفاف إلى معتم بضغطة زر بسيطة.",
  },
  {
    icon: Layers,
    titleEn: "Digital Signage",
    titleAr: "اللافتات الرقمية",
    descEn: "Content management solutions for digital displays in retail, hospitality, and corporate sectors.",
    descAr: "حلول إدارة المحتوى للشاشات الرقمية في قطاعات التجزئة والضيافة والشركات.",
  },
]

const features = [
  { en: "Premium Quality Displays", ar: "شاشات بجودة ممتازة" },
  { en: "Professional Installation", ar: "تركيب احترافي" },
  { en: "Content Management Systems", ar: "أنظمة إدارة المحتوى" },
  { en: "Maintenance & Support", ar: "الصيانة والدعم" },
]

export default function LedSmartFilmPage() {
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
                {locale === "en" ? "LED & Smart Film" : "شاشات LED والزجاج الذكي"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                {locale === "en" 
                  ? "Visual Display Solutions"
                  : "حلول العرض المرئي"
                }
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "Transform your spaces with stunning LED displays and smart film technology. From digital signage to switchable privacy glass, we deliver cutting-edge visual solutions."
                  : "حوّل مساحاتك بشاشات LED المذهلة وتقنية الزجاج الذكي. من اللافتات الرقمية إلى زجاج الخصوصية القابل للتحويل، نقدم حلولاً بصرية متطورة."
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
                  src="/images/services/led-display.jpg"
                  alt="LED Display Solutions"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold">4K+</div>
                <div className="text-sm opacity-80">{locale === "en" ? "Resolution" : "دقة"}</div>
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
              {locale === "en" ? "Display Solutions" : "حلول العرض"}
            </h2>
            <p className="text-muted-foreground">
              {locale === "en"
                ? "Premium visual display products for every application"
                : "منتجات عرض مرئي ممتازة لكل تطبيق"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ledServices.map((service, index) => (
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

      {/* Smart Film Feature */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <div className="flex gap-4 mb-6 justify-center">
                    <div className="w-32 h-48 rounded-lg bg-background/80 shadow-lg" />
                    <div className="w-32 h-48 rounded-lg bg-primary/50 shadow-lg" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {locale === "en" ? "Transparent ↔ Opaque" : "شفاف ↔ معتم"}
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {locale === "en" ? "Smart Film Technology" : "تقنية الزجاج الذكي"}
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "Our PDLC Smart Film technology allows instant privacy control at the flip of a switch. Perfect for office partitions, conference rooms, storefronts, and residential applications."
                  : "تتيح تقنية الزجاج الذكي PDLC لدينا التحكم الفوري في الخصوصية بضغطة زر. مثالية لفواصل المكاتب وغرف الاجتماعات وواجهات المحلات والتطبيقات السكنية."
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
                  {locale === "en" ? "Request a Quote" : "اطلب عرض سعر"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
