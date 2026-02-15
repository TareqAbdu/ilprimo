"use client"

import React from "react"
import { useState, useEffect } from "react"
import { fetchSolutions } from "@/lib/api"

import Link from "next/link"
import Image from "next/image"
import { useI18n } from "@/lib/i18n"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { solutions } from "@/lib/solutions"
import { cn } from "@/lib/utils"
import { Preloader, SkeletonGrid } from "@/components/preloader"
import { 
  Hotel, 
  GraduationCap, 
  Factory, 
  UtensilsCrossed, 
  ShoppingCart, 
  Hospital,
  Baby,
  Building2,
  Warehouse,
  Building,
  Home,
  ArrowRight,
  CheckCircle,
  Phone
} from "lucide-react"

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Hotel,
  GraduationCap,
  Factory,
  UtensilsCrossed,
  ShoppingCart,
  Hospital,
  Baby,
  Building2,
  Warehouse,
  Building,
  Home,
}

export default function SolutionsPage() {
  const { locale, t } = useI18n()
  const isRTL = locale === "ar"

  const [dynamicSolutions, setDynamicSolutions] = useState<typeof solutions | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchSolutions(locale).then((apiSolutions) => {
      if (apiSolutions.length > 0) {
        setDynamicSolutions(apiSolutions.map((s, i) => ({
          id: String(s.id),
          slug: s.slug,
          nameEn: s.title,
          nameAr: s.title,
          descriptionEn: s.description || "",
          descriptionAr: s.description || "",
          icon: solutions[i]?.icon || "Building",
          color: solutions[i]?.color || "bg-primary",
          image: s.image || solutions[i]?.image || "/placeholder.svg",
          services: solutions[i]?.services || [],
          productCategories: solutions[i]?.productCategories || [],
          features: solutions[i]?.features || [],
          benefits: solutions[i]?.benefits || [],
        })))
      }
    }).catch((err) => {
      console.warn("Solutions API failed, using fallback:", err)
    }).finally(() => {
      setLoading(false)
    })
  }, [locale])

  const displaySolutions = dynamicSolutions || solutions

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
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              {locale === "ar" 
                ? "اعثر على الحل الأمثل لاحتياجاتك" 
                : "Find the Best Solution for Your Needs"}
            </h1>
            <p className="text-xl text-primary-foreground/80 mb-8">
              {locale === "ar"
                ? "حلول أمنية وتقنية مخصصة لكل قطاع وصناعة. نحن شريكك الموثوق في حماية أعمالك."
                : "Customized security and technology solutions for every sector and industry. We are your trusted partner in protecting your business."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/contact">
                  <Phone className="h-5 w-5 me-2" />
                  {locale === "ar" ? "احصل على استشارة مجانية" : "Get Free Consultation"}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link href="/store">
                  {locale === "ar" ? "تصفح منتجاتنا" : "Browse Our Products"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {locale === "ar" ? "حلولنا حسب القطاع" : "Our Solutions by Sector"}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {locale === "ar"
                ? "اختر قطاعك واكتشف الحلول المصممة خصيصاً لتلبية احتياجاتك"
                : "Select your sector and discover solutions designed specifically to meet your needs"}
            </p>
          </div>

          {loading ? (
            <SkeletonGrid count={8} columns={4} />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displaySolutions.map((solution) => {
                const IconComponent = iconMap[solution.icon] || Building
                return (
                  <Link key={solution.id} href={`/solutions/${solution.slug}`}>
                    <Card className="group h-full overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={solution.image || "/placeholder.svg"}
                          alt={locale === "ar" ? solution.nameAr : solution.nameEn}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className={cn(
                          "absolute top-4 start-4 w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg",
                          solution.color
                        )}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                          {locale === "ar" ? solution.nameAr : solution.nameEn}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {locale === "ar" ? solution.descriptionAr : solution.descriptionEn}
                        </p>
                        <div className="flex items-center text-primary text-sm font-medium">
                          {locale === "ar" ? "اكتشف المزيد" : "Learn More"}
                          <ArrowRight className={cn("h-4 w-4 ms-1 group-hover:translate-x-1 transition-transform", isRTL && "rotate-180 group-hover:-translate-x-1")} />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {locale === "ar" ? "لماذا تختار iL Primo For Tech؟" : "Why Choose iL Primo For Tech?"}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  titleEn: "Expert Consultation",
                  titleAr: "استشارة متخصصة",
                  descEn: "Free site assessment and customized solutions",
                  descAr: "تقييم مجاني للموقع وحلول مخصصة"
                },
                {
                  titleEn: "Quality Products",
                  titleAr: "منتجات عالية الجودة",
                  descEn: "Premium brands with warranty coverage",
                  descAr: "علامات تجارية متميزة مع ضمان"
                },
                {
                  titleEn: "Professional Installation",
                  titleAr: "تركيب احترافي",
                  descEn: "Certified technicians for all installations",
                  descAr: "فنيون معتمدون لجميع التركيبات"
                },
                {
                  titleEn: "24/7 Support",
                  titleAr: "دعم على مدار الساعة",
                  descEn: "Round-the-clock technical support",
                  descAr: "دعم فني على مدار الساعة"
                },
              ].map((item, index) => (
                <div key={index} className="bg-background rounded-xl p-6 shadow-sm">
                  <CheckCircle className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">
                    {locale === "ar" ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {locale === "ar" ? item.descAr : item.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              {locale === "ar" ? "هل أنت مستعد لتأمين عملك؟" : "Ready to Secure Your Business?"}
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              {locale === "ar"
                ? "تواصل معنا اليوم للحصول على استشارة مجانية وعرض أسعار مخصص"
                : "Contact us today for a free consultation and customized quote"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/contact">
                  {locale === "ar" ? "تواصل معنا" : "Contact Us"}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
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
    </>
  )
}
