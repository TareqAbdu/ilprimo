"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowRight, ChevronLeft, ChevronRight, Shield, CheckCircle, Headphones } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import { fetchSliders, type ApiSlider } from "@/lib/api"

const defaultSlides = [
  {
    image: "/images/slider/security-systems.jpg",
    titleEn: "Advanced Security Systems",
    titleAr: "أنظمة أمنية متقدمة",
    subtitleEn: "Smart CCTV, AI Analytics & Access Control",
    subtitleAr: "كاميرات مراقبة ذكية، تحليلات AI والتحكم في الدخول",
    descEn: "Protect your property with cutting-edge surveillance and intelligent security solutions trusted across the UAE.",
    descAr: "احمِ ممتلكاتك بأحدث حلول المراقبة والأمن الذكية الموثوقة في جميع أنحاء الإمارات.",
    href: "/services/security",
  },
  {
    image: "/images/slider/network-infrastructure.jpg",
    titleEn: "Network Infrastructure & ELV",
    titleAr: "البنية التحتية للشبكات وأنظمة ELV",
    subtitleEn: "Structured Cabling & Fiber Optics",
    subtitleAr: "تمديدات منظمة وألياف ضوئية",
    descEn: "Professional infrastructure solutions designed for today's connected buildings and future scalability.",
    descAr: "حلول بنية تحتية احترافية مصممة للمباني المتصلة اليوم والتوسع المستقبلي.",
    href: "/services/infrastructure",
  },
  {
    image: "/images/slider/smart-building.jpg",
    titleEn: "Smart Building Solutions",
    titleAr: "حلول المباني الذكية",
    subtitleEn: "LED Displays, VOIP & Smart Film",
    subtitleAr: "شاشات LED، VOIP والزجاج الذكي",
    descEn: "Transform your space with intelligent building systems that enhance efficiency and modern aesthetics.",
    descAr: "حوّل مساحتك بأنظمة مباني ذكية تعزز الكفاءة والمظهر العصري.",
    href: "/services/led-smartfilm",
  },
]

const trustIndicators = [
  { icon: Shield, keyEn: "SIRA Compliant", keyAr: "متوافق مع SIRA" },
  { icon: CheckCircle, keyEn: "Certified Integrator", keyAr: "متكامل معتمد" },
  { icon: Headphones, keyEn: "24/7 Support", keyAr: "دعم على مدار الساعة" },
]

export function HeroSlider() {
  const { locale, dir } = useI18n()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [slides, setSlides] = useState(defaultSlides)
  const [dataReady, setDataReady] = useState(false)

  // Fetch slides from API
  useEffect(() => {
    fetchSliders(locale).then((apiSlides) => {
      if (apiSlides.length > 0) {
        setSlides(apiSlides.map(s => ({
          image: s.image || "/placeholder.svg",
          titleEn: s.title,
          titleAr: s.title,
          subtitleEn: s.description || "",
          subtitleAr: s.description || "",
          descEn: s.description || "",
          descAr: s.description || "",
          href: s.button_url || "/services",
        })))
      }
    }).catch((err) => {
      console.warn("Sliders API failed, using fallback:", err)
    }).finally(() => {
      setDataReady(true)
    })
  }, [locale])

  const nextSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setTimeout(() => setIsAnimating(false), 700)
  }, [isAnimating, slides.length])

  const prevSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setTimeout(() => setIsAnimating(false), 700)
  }, [isAnimating, slides.length])

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return
    setIsAnimating(true)
    setCurrentSlide(index)
    setTimeout(() => setIsAnimating(false), 700)
  }

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000)
    return () => clearInterval(interval)
  }, [nextSlide])

  const slide = slides[currentSlide]

  return (
    <section id="home" className="relative h-screen min-h-[700px] overflow-hidden" dir={dir}>
      {/* Loading shimmer overlay - fades when data ready */}
      {!dataReady && (
        <div className="absolute inset-0 z-30 bg-foreground/90 flex items-center justify-center transition-opacity duration-700">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-background/10" />
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-accent animate-spin" />
            </div>
            <div className="h-8 w-64 bg-background/10 rounded-lg animate-pulse mx-auto mb-4" />
            <div className="h-4 w-48 bg-background/10 rounded animate-pulse mx-auto" />
          </div>
        </div>
      )}
      {/* Background Images */}
      {slides.map((s, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-all duration-700 ease-out",
            index === currentSlide 
              ? "opacity-100 scale-100" 
              : "opacity-0 scale-105"
          )}
        >
          <Image
            src={s.image || "/placeholder.svg"}
            alt={locale === "en" ? s.titleEn : s.titleAr}
            fill
            className="object-cover"
            priority={index === 0}
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/50" />
        </div>
      ))}

      {/* Animated Background Elements */}
      <AnimatedBackground variant="hero" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            {/* Animated badge */}
            <div
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 backdrop-blur-sm text-accent text-sm font-medium mb-6",
                "transition-all duration-500 delay-100",
                isAnimating ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
              )}
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              {locale === "en" ? slide.subtitleEn : slide.subtitleAr}
            </div>

            {/* Title */}
            <h1
              className={cn(
                "text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight mb-6",
                "transition-all duration-500 delay-200",
                isAnimating ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
              )}
            >
              {locale === "en" ? slide.titleEn : slide.titleAr}
            </h1>

            {/* Description */}
            <p
              className={cn(
                "text-lg md:text-xl text-background/80 max-w-2xl mb-8 leading-relaxed",
                "transition-all duration-500 delay-300",
                isAnimating ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
              )}
            >
              {locale === "en" ? slide.descEn : slide.descAr}
            </p>

            {/* CTA Buttons */}
            <div
              className={cn(
                "flex flex-wrap gap-4 mb-12",
                "transition-all duration-500 delay-400",
                isAnimating ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
              )}
            >
              <Button 
                asChild 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-base font-medium group"
              >
                <Link href={slide.href}>
                  {locale === "en" ? "Explore Service" : "استكشف الخدمة"}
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
                className="border-background/50 text-background hover:bg-background hover:text-foreground px-8 py-6 text-base font-medium bg-transparent"
              >
                <Link href="#contact">
                  {locale === "en" ? "Get a Quote" : "احصل على عرض سعر"}
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div
              className={cn(
                "flex flex-wrap items-center gap-6",
                "transition-all duration-500 delay-500",
                isAnimating ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
              )}
            >
              {trustIndicators.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-background/80">
                  <item.icon className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium">
                    {locale === "en" ? item.keyEn : item.keyAr}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        className={cn(
          "absolute top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-background/10 backdrop-blur-sm text-background",
          "hover:bg-background/20 transition-all duration-300",
          "hidden md:flex items-center justify-center",
          dir === "rtl" ? "right-6" : "left-6"
        )}
        aria-label="Previous slide"
      >
        <ChevronLeft className={cn("w-6 h-6", dir === "rtl" && "rotate-180")} />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className={cn(
          "absolute top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-background/10 backdrop-blur-sm text-background",
          "hover:bg-background/20 transition-all duration-300",
          "hidden md:flex items-center justify-center",
          dir === "rtl" ? "left-6" : "right-6"
        )}
        aria-label="Next slide"
      >
        <ChevronRight className={cn("w-6 h-6", dir === "rtl" && "rotate-180")} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            className={cn(
              "transition-all duration-300",
              index === currentSlide 
                ? "w-10 h-2 bg-accent rounded-full" 
                : "w-2 h-2 bg-background/50 rounded-full hover:bg-background/70"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-background/20 z-20">
        <div 
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </section>
  )
}
