"use client"

import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { 
  Workflow, 
  BadgeCheck, 
  HeadphonesIcon,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    icon: Workflow,
    titleKey: "why.delivery.title",
    descKey: "why.delivery.desc",
    number: "01",
  },
  {
    icon: BadgeCheck,
    titleKey: "why.certified.title",
    descKey: "why.certified.desc",
    number: "02",
  },
  {
    icon: HeadphonesIcon,
    titleKey: "why.support.title",
    descKey: "why.support.desc",
    number: "03",
  },
]

export function WhyChooseUsSection() {
  const { t, dir, locale } = useI18n()

  return (
    <section id="why" className="py-24 bg-secondary/30 relative overflow-hidden" dir={dir}>
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              {t("why.title")}
            </span>
            <h2 className={cn(
              "text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight",
              locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
            )}>
              {t("why.subtitle")}
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {locale === "en"
                ? "We bring expertise, reliability, and innovation to every project. Our commitment to excellence ensures your ELV systems are built to the highest standards."
                : "نجلب الخبرة والموثوقية والابتكار لكل مشروع. التزامنا بالتميز يضمن بناء أنظمة ELV الخاصة بك بأعلى المعايير."
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Link href="#contact">
                  {t("hero.cta.survey")}
                  <ArrowRight className={cn(
                    "w-4 h-4 ml-2",
                    dir === "rtl" && "rotate-180 ml-0 mr-2"
                  )} />
                </Link>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <Link href="#about">
                  {t("common.learnMore")}
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={cn(
                  "relative p-6 rounded-2xl bg-card border border-border/50",
                  "transition-all duration-300 hover:shadow-lg hover:border-primary/20",
                  "group"
                )}
              >
                <div className="flex gap-6">
                  {/* Number */}
                  <div className="hidden sm:flex">
                    <span className="text-5xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                      {feature.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-3">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                        "bg-primary/10 text-primary",
                        "transition-transform duration-300 group-hover:scale-110"
                      )}>
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className={cn(
                          "text-lg font-semibold text-foreground mb-2",
                          locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
                        )}>
                          {t(feature.titleKey)}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {t(feature.descKey)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Accent */}
                <div className={cn(
                  "absolute top-0 h-full w-1 rounded-l-full bg-primary",
                  "scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center",
                  dir === "rtl" ? "right-0 rounded-l-none rounded-r-full" : "left-0"
                )} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
