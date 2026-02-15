"use client"

import Image from "next/image"
import Link from "next/link"
import { I18nProvider, useI18n } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { 
  ArrowRight,
  MapPin,
  Target,
  Eye,
  CheckCircle
} from "lucide-react"

const processSteps = [
  { en: "Free Site Survey", ar: "معاينة مجانية للموقع", icon: "1" },
  { en: "Technical Design", ar: "التصميم الفني المناسب للمكان", icon: "2" },
  { en: "Professional Installation", ar: "التركيب الاحترافي", icon: "3" },
  { en: "Programming & Setup", ar: "البرمجة وضبط الأنظمة", icon: "4" },
  { en: "User Training", ar: "تدريب المستخدم", icon: "5" },
  { en: "Ongoing Support & AMC", ar: "صيانة دورية وعقود صيانة سنوية", icon: "6" },
]

const emirates = [
  { en: "Dubai", ar: "دبي" },
  { en: "Abu Dhabi", ar: "أبوظبي" },
  { en: "Sharjah", ar: "الشارقة" },
  { en: "Ajman", ar: "عجمان" },
  { en: "Ras Al Khaimah", ar: "رأس الخيمة" },
  { en: "Fujairah", ar: "الفجيرة" },
  { en: "Umm Al Quwain", ar: "أم القيوين" },
]

function AboutContent() {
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
                {locale === "en" ? "About Us" : "من نحن"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                {locale === "en" 
                  ? "Your Trusted ELV Partner in the UAE"
                  : "شريكك الموثوق في أنظمة ELV في الإمارات"
                }
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {locale === "en"
                  ? "ILPRIMO For Tech is a leading ELV systems integrator in the UAE, specializing in comprehensive security and infrastructure solutions. We design, install, and maintain intelligent building systems that enhance safety, efficiency, and connectivity."
                  : "إل بريمو للتقنية هي شركة رائدة في تكامل أنظمة ELV في الإمارات، متخصصة في حلول الأمن والبنية التحتية الشاملة. نقوم بتصميم وتركيب وصيانة أنظمة المباني الذكية التي تعزز السلامة والكفاءة والاتصال."
                }
              </p>
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Link href="/contact">
                  {locale === "en" ? "Get in Touch" : "تواصل معنا"}
                  <ArrowRight className={cn("w-4 h-4", dir === "rtl" && "rotate-180")} />
                </Link>
              </Button>
            </div>
            <div className="relative flex justify-center">
              <Image
                src="/images/logo.png"
                alt="ILPRIMO For Tech - A Partner You Can Trust"
                width={400}
                height={400}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 lg:p-10 bg-card rounded-2xl border border-border/50">
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                {locale === "en" ? "Our Mission" : "مهمتنا"}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {locale === "en"
                  ? "To deliver smart, scalable, and secure ELV solutions that protect properties and enhance connectivity across the UAE. We are committed to excellence in every project we undertake."
                  : "تقديم حلول ELV ذكية وقابلة للتوسع وآمنة تحمي الممتلكات وتعزز الاتصال في جميع أنحاء الإمارات. نحن ملتزمون بالتميز في كل مشروع نقوم به."
                }
              </p>
            </div>
            <div className="p-8 lg:p-10 bg-card rounded-2xl border border-border/50">
              <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                <Eye className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                {locale === "en" ? "Our Vision" : "رؤيتنا"}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {locale === "en"
                  ? "To be the most trusted ELV systems integrator in the UAE, known for our technical expertise, customer-centric approach, and commitment to delivering exceptional results."
                  : "أن نكون أكثر متكامل أنظمة ELV موثوقية في الإمارات، معروفين بخبرتنا الفنية ونهجنا المتمحور حول العملاء والتزامنا بتقديم نتائج استثنائية."
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {locale === "en" ? "Our End-to-End Process" : "عمليتنا المتكاملة من البداية للنهاية"}
            </h2>
            <p className="text-muted-foreground">
              {locale === "en"
                ? "We handle everything from site survey and design, through installation and programming, to maintenance, with a professional approach that guarantees the best result."
                : "نشتغل من المعاينة والتصميم، لين التركيب والبرمجة والصيانة، بأسلوب احترافي يضمن لك أفضل نتيجة."
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-6 bg-card rounded-xl border border-border/50 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {step.icon}
                </div>
                <div>
                  <span className="font-semibold text-foreground">
                    {locale === "en" ? step.en : step.ar}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-accent" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {locale === "en" ? "We Serve All Emirates" : "نخدم جميع الإمارات"}
            </h2>
            <p className="text-primary-foreground/80">
              {locale === "en"
                ? "Our team operates across all seven Emirates of the UAE"
                : "يعمل فريقنا في جميع الإمارات السبع"
              }
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {emirates.map((emirate, index) => (
              <div 
                key={index}
                className="px-6 py-3 rounded-full bg-primary-foreground/10 border border-primary-foreground/20"
              >
                <span className="font-medium">
                  {locale === "en" ? emirate.en : emirate.ar}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function AboutPage() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <AboutContent />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </I18nProvider>
  )
}
