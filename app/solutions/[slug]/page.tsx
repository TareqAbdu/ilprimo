"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { fetchSolution, type ApiSolutionDetail } from "@/lib/api"
import { ArrowRight, CheckCircle, Loader2, Star, Phone } from "lucide-react"
import { SkeletonHero } from "@/components/preloader"

function safeArray(val: any): string[] {
  if (Array.isArray(val)) return val
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
  return []
}

export default function SolutionDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const { locale, dir } = useI18n()
  const isRTL = locale === "ar"
  const [solution, setSolution] = useState<ApiSolutionDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const data = await fetchSolution(slug, locale)
      if (data) {
        data.features = safeArray(data.features)
        data.benefits = safeArray(data.benefits)
      }
      setSolution(data)
      setLoading(false)
    }
    if (slug) load()
  }, [slug, locale])

  if (loading) {
    return (
      <>
        <Header />
        <SkeletonHero />
        <div className="animate-pulse py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="h-6 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-5/6" />
              <div className="h-4 bg-muted rounded w-2/3" />
            </div>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  if (!solution) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-bold text-foreground">
            {locale === "en" ? "Solution Not Found" : "الحل غير موجود"}
          </h1>
          <Button asChild variant="outline">
            <Link href="/solutions">
              {locale === "en" ? "Back to Solutions" : "العودة للحلول"}
            </Link>
          </Button>
        </div>
        <Footer />
      </>
    )
  }

  const features = safeArray(solution.features)
  const benefits = safeArray(solution.benefits)

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary/95 to-primary/90 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-primary-foreground text-sm font-semibold mb-6">
                {locale === "en" ? "Industry Solution" : "حل صناعي"}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
                {solution.title}
              </h1>
              <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
                {solution.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link href="/contact">
                    {locale === "en" ? "Get Free Consultation" : "احصل على استشارة مجانية"}
                    <ArrowRight className={cn("w-4 h-4 ms-2", isRTL && "rotate-180")} />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Link href="/store">
                    {locale === "en" ? "Browse Products" : "تصفح المنتجات"}
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                {solution.image ? (
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src="/images/solutions/default.jpg"
                    alt={solution.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section (HTML from admin) */}
      {solution.content && (
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div
              className="max-w-4xl mx-auto prose prose-lg dark:prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary prose-img:rounded-2xl"
              dangerouslySetInnerHTML={{ __html: solution.content }}
            />
          </div>
        </section>
      )}

      {/* Features Section */}
      {features.length > 0 && (
        <section className="py-16 lg:py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {locale === "en" ? "Key Features" : "الميزات الرئيسية"}
              </h2>
              <p className="text-muted-foreground">
                {locale === "en"
                  ? "Discover what makes this solution stand out"
                  : "اكتشف ما يميز هذا الحل"}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="p-8 bg-card rounded-2xl border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{feature}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits Section */}
      {benefits.length > 0 && (
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                  {solution.image ? (
                    <img
                      src={solution.image}
                      alt={solution.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src="/images/solutions/default.jpg"
                      alt={solution.title}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  {locale === "en" ? "Benefits" : "الفوائد"}
                </h2>
                <p className="text-muted-foreground mb-8">
                  {locale === "en"
                    ? "Why businesses choose this solution"
                    : "لماذا تختار الشركات هذا الحل"}
                </p>
                <div className="space-y-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Star className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
                <Button
                  asChild
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Link href="/contact">
                    {locale === "en" ? "Get Started" : "ابدأ الآن"}
                    <ArrowRight className={cn("w-4 h-4 ms-2", isRTL && "rotate-180")} />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              {locale === "en" ? "Ready to Get Started?" : "هل أنت مستعد للبدء؟"}
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              {locale === "en"
                ? "Contact our team today for a free consultation and customized quote"
                : "تواصل مع فريقنا اليوم للحصول على استشارة مجانية وعرض أسعار مخصص"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                asChild
              >
                <Link href="/contact">
                  {locale === "en" ? "Contact Us" : "تواصل معنا"}
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <a href="tel:+97143210082">
                  <Phone className="h-5 w-5 me-2" />
                  +971 4 321 0082
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  )
}
