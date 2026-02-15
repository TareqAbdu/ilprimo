"use client"

import { useState, useEffect } from "react"
import { fetchProducts, fetchCategories, fetchBrands, type ApiProduct, type ApiCategory } from "@/lib/api"
import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { products, categories, brands } from "@/lib/store/products"
import { BrandsCarousel } from "@/components/store/brands-carousel"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { 
  Star, 
  ShoppingCart, 
  ArrowRight,
  Truck,
  Shield,
  CreditCard,
  Headphones
} from "lucide-react"

export default function StorePage() {
  const { locale, t } = useI18n()
  const { addToCart, cart } = useStore()
  const isRTL = locale === "ar"

  const [apiProducts, setApiProducts] = useState<any[]>([])
  const [apiCategories, setApiCategories] = useState<any[]>([])
  const [useApi, setUseApi] = useState(false)

  useEffect(() => {
    Promise.all([
      fetchProducts({ lang: locale, featured: true, per_page: 8 }),
      fetchCategories(locale),
    ]).then(([productsRes, cats]) => {
      if (productsRes.data.length > 0) {
        // Map API products to local Product shape
        const mapped = productsRes.data.map((p: any) => ({
          id: String(p.id),
          nameEn: p.name,
          nameAr: p.name,
          descriptionEn: p.description || "",
          descriptionAr: p.description || "",
          price: p.price,
          originalPrice: p.original_price || undefined,
          image: p.images?.[0] || "/placeholder.svg",
          images: p.images || [],
          category: p.category?.slug || "",
          categoryEn: p.category?.name || "",
          categoryAr: p.category?.name || "",
          brand: p.brand?.name || "",
          rating: p.rating || 0,
          reviews: p.reviews_count || 0,
          stock: p.stock || 0,
          features: [],
          specifications: [],
          isNew: p.is_new || false,
          isFeatured: p.is_featured || false,
          discount: p.discount_percentage ? Math.round(p.discount_percentage) : undefined,
        }))
        setApiProducts(mapped)
        setUseApi(true)
      }
      if (cats.length > 0) {
        setApiCategories(cats.map((c: any) => ({
          id: c.slug,
          nameEn: c.name,
          nameAr: c.name,
          icon: "📦",
        })))
      }
    })
  }, [locale])

  const displayProducts = useApi ? apiProducts : products
  const displayCategories = apiCategories.length > 0 ? apiCategories : categories

  const featuredProducts = displayProducts.filter((p: any) => p.isFeatured).slice(0, 4)
  const newProducts = displayProducts.filter((p: any) => p.isNew).slice(0, 4)
  const saleProducts = displayProducts.filter((p: any) => p.discount && p.discount > 0).slice(0, 4)

  const isInCart = (productId: string) => cart.some(item => item.product.id === productId)
  
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2)_0%,transparent_50%)]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Badge className="bg-accent text-accent-foreground mb-4">
              {locale === "ar" ? "متجر إل بريمو للتقنية" : "ILPRIMO Tech Store"}
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
              {locale === "ar" 
                ? "أجهزة أمن وشبكات احترافية"
                : "Professional Security & Network Equipment"
              }
            </h1>
            <p className="text-lg lg:text-xl opacity-90 mb-8 leading-relaxed text-pretty">
              {locale === "ar"
                ? "تسوق أحدث كاميرات المراقبة وأنظمة التحكم في الدخول ومعدات الشبكات من أفضل العلامات التجارية العالمية"
                : "Shop the latest surveillance cameras, access control systems, and networking equipment from top global brands"
              }
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/store/products">
                  {t("store.shopNow")}
                  <ArrowRight className={cn("h-5 w-5 ms-2", isRTL && "rotate-180")} />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
                <Link href="/contact">
                  {locale === "ar" ? "تواصل للمشاريع الكبيرة" : "Contact for Large Projects"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Trust Badges */}
      <section className="bg-muted py-6 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3 justify-center">
              <Truck className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">
                {locale === "ar" ? "شحن مجاني فوق 500 درهم" : "Free Shipping 500+ AED"}
              </span>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">
                {locale === "ar" ? "ضمان سنتين" : "2 Year Warranty"}
              </span>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <CreditCard className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">
                {locale === "ar" ? "الدفع عند الاستلام" : "Cash on Delivery"}
              </span>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <Headphones className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">
                {locale === "ar" ? "دعم فني 24/7" : "24/7 Support"}
              </span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">{locale === "ar" ? "تسوق حسب الفئة" : "Shop by Category"}</h2>
            <Button variant="outline" asChild>
              <Link href="/store/products">{t("common.viewAll")}</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {displayCategories.map((cat: any) => (
              <Link 
                key={cat.id}
                href={`/store/products?category=${cat.id}`}
                className="group"
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <div className="text-3xl">{cat.icon}</div>
                    </div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {locale === "ar" ? cat.nameAr : cat.nameEn}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">{t("store.featured")}</h2>
            <Button variant="outline" asChild>
              <Link href="/store/products">{t("common.viewAll")}</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow bg-card">
                <Link href={`/store/products/${product.id}`}>
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={locale === "ar" ? product.nameAr : product.nameEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.discount && (
                      <Badge className="absolute top-2 start-2 bg-red-500">
                        -{product.discount}%
                      </Badge>
                    )}
                    {product.isFeatured && (
                      <Badge className="absolute top-2 end-2 bg-accent">
                        {locale === "ar" ? "مميز" : "Featured"}
                      </Badge>
                    )}
                  </div>
                </Link>
                <CardContent className="p-4">
                  <div className="text-xs text-muted-foreground mb-1">{product.brand}</div>
                  <Link href={`/store/products/${product.id}`}>
                    <h3 className="font-semibold line-clamp-2 hover:text-primary transition-colors">
                      {locale === "ar" ? product.nameAr : product.nameEn}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-1 mt-2">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-3.5 w-3.5",
                            i < Math.floor(product.rating) 
                              ? "fill-yellow-400 text-yellow-400" 
                              : "text-muted-foreground"
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">AED {product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          AED {product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button
                    className="w-full mt-3"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault()
                      addToCart({ product, quantity: 1 })
                    }}
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="h-4 w-4 me-2" />
                    {t("store.addToCart")}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">{locale === "ar" ? "وصل حديثاً" : "New Arrivals"}</h2>
              <Button variant="outline" asChild>
                <Link href="/store/products">{t("common.viewAll")}</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newProducts.map((product) => (
                <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                  <Link href={`/store/products/${product.id}`}>
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={locale === "ar" ? product.nameAr : product.nameEn}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-2 start-2 bg-accent">
                        {locale === "ar" ? "جديد" : "NEW"}
                      </Badge>
                    </div>
                  </Link>
                  <CardContent className="p-4">
                    <div className="text-xs text-muted-foreground mb-1">{product.brand}</div>
                    <Link href={`/store/products/${product.id}`}>
                      <h3 className="font-semibold line-clamp-2 hover:text-primary transition-colors">
                        {locale === "ar" ? product.nameAr : product.nameEn}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="font-bold text-lg">AED {product.price}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
      
      {/* Brands Carousel */}
      <BrandsCarousel />
      
      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {locale === "ar" ? "تحتاج مساعدة في اختيار المنتج المناسب؟" : "Need Help Choosing the Right Product?"}
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            {locale === "ar"
              ? "فريقنا من الخبراء جاهز لمساعدتك في اختيار أفضل حل لاحتياجاتك"
              : "Our team of experts is ready to help you choose the best solution for your needs"
            }
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <a href="https://wa.me/971501234567">
                {locale === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
              <Link href="/contact">
                {locale === "ar" ? "اتصل بنا" : "Contact Us"}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
