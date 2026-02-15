"use client"

import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Shield, CheckCircle, Headphones } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const { t, dir, locale } = useI18n()

  const trustIndicators = [
    { icon: Shield, key: "trust.sira" },
    { icon: CheckCircle, key: "trust.certified" },
    { icon: Headphones, key: "trust.support" },
  ]

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center overflow-hidden"
      dir={dir}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/30" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-highlight/5 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(74,44,122,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(74,44,122,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto px-4 relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust Badge */}
          <div className={cn(
            "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-sm text-sm font-medium text-secondary-foreground mb-8",
            "animate-fade-in opacity-0 [animation-delay:200ms] [animation-fill-mode:forwards]"
          )}>
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            {t("trust.delivery")}
          </div>

          {/* Main Headline */}
          <h1 className={cn(
            "text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6",
            "animate-fade-in opacity-0 [animation-delay:400ms] [animation-fill-mode:forwards]",
            locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-poppins)]"
          )}>
            <span className="text-primary">{locale === "en" ? "Integrated ELV & Security" : "أنظمة ELV والأمن"}</span>
            <br />
            <span className="text-accent">{locale === "en" ? "Systems Across the UAE" : "المتكاملة في الإمارات"}</span>
          </h1>

          {/* Subheadline */}
          <p className={cn(
            "text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed",
            "animate-fade-in opacity-0 [animation-delay:600ms] [animation-fill-mode:forwards]"
          )}>
            {t("hero.subheadline")}
          </p>

          {/* CTA Buttons */}
          <div className={cn(
            "flex flex-col sm:flex-row items-center justify-center gap-4 mb-12",
            "animate-fade-in opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards]"
          )}>
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base font-medium group"
            >
              <Link href="#contact">
                {t("hero.cta.survey")}
                <ArrowRight className={cn(
                  "w-4 h-4 transition-transform group-hover:translate-x-1",
                  dir === "rtl" && "rotate-180 group-hover:-translate-x-1"
                )} />
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-base font-medium bg-transparent"
            >
              <Link href="#contact">
                {t("hero.cta.quote")}
              </Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-base font-medium"
            >
              <a href="https://wa.me/971523380226" target="_blank" rel="noopener noreferrer">
                {t("hero.cta.whatsapp")}
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className={cn(
            "flex flex-wrap items-center justify-center gap-6 md:gap-10",
            "animate-fade-in opacity-0 [animation-delay:1000ms] [animation-fill-mode:forwards]"
          )}>
            {trustIndicators.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-muted-foreground">
                <item.icon className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">{t(item.key)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={cn(
          "absolute bottom-8 left-1/2 -translate-x-1/2",
          "animate-fade-in opacity-0 [animation-delay:1200ms] [animation-fill-mode:forwards]"
        )}>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">
              {locale === "en" ? "Scroll to explore" : "اكتشف المزيد"}
            </span>
            <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
              <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
