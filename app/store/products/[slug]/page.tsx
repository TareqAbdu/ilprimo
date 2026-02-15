"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { fetchProduct, type ApiProduct, type ApiProductAttribute, type ApiProductVariation } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  ShoppingCart,
  Plus,
  Minus,
  Star,
  CheckCircle,
  ArrowRight,
  Loader2,
  Package,
  ChevronRight,
} from "lucide-react"
import { SkeletonProductDetail } from "@/components/preloader"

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

export default function ProductDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const { locale, dir } = useI18n()
  const { addToCart } = useStore()
  const [product, setProduct] = useState<ApiProduct | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<"specs" | "features">("specs")
  const [selectedAttributes, setSelectedAttributes] = useState<Record<number, number>>({})
  const [selectedVariation, setSelectedVariation] = useState<ApiProductVariation | null>(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const data = await fetchProduct(slug, locale)
      if (data) {
        data.features = safeArray(data.features)
      }
      setProduct(data)
      setLoading(false)
    }
    if (slug) load()
  }, [slug, locale])

  const findVariation = (attrs: Record<number, number>) => {
    if (!product?.variations) return null
    return product.variations.find(v =>
      v.attributes.every(a => attrs[a.attribute_id] === a.value_id) &&
      Object.keys(attrs).length === v.attributes.length
    ) || null
  }

  useEffect(() => {
    const v = findVariation(selectedAttributes)
    setSelectedVariation(v)
    if (v && v.images.length > 0) setSelectedImage(0)
  }, [selectedAttributes])

  if (loading) {
    return <SkeletonProductDetail />
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <Package className="w-16 h-16 text-muted-foreground" />
        <h1 className="text-2xl font-bold text-foreground">
          {locale === "en" ? "Product Not Found" : "المنتج غير موجود"}
        </h1>
        <Button asChild variant="outline">
          <Link href="/store/products">
            {locale === "en" ? "Back to Products" : "العودة للمنتجات"}
          </Link>
        </Button>
      </div>
    )
  }

  const features = safeArray(product.features)

  const handleAddToCart = () => {
    const displayPrice = selectedVariation?.price ?? product.price
    const displayOriginalPrice = selectedVariation?.original_price ?? product.original_price
    const displayImages = (selectedVariation?.images?.length ? selectedVariation.images : product.images) || []
    const stockCount = selectedVariation ? selectedVariation.stock : product.stock

    const cartItem: any = {
      product: {
        id: String(product.id),
        slug: product.slug,
        nameEn: product.name,
        nameAr: product.name,
        descriptionEn: product.description || "",
        descriptionAr: product.description || "",
        price: displayPrice,
        originalPrice: displayOriginalPrice || undefined,
        image: displayImages[0] || "/placeholder.svg",
        images: displayImages,
        category: product.category?.slug || "",
        categoryEn: product.category?.name || "",
        categoryAr: product.category?.name || "",
        brand: product.brand?.name || "",
        rating: product.rating,
        reviews: product.reviews_count,
        stock: stockCount,
        features: [],
        specifications: [],
      },
      quantity,
    }

    // Add variation data if a variation is selected
    if (selectedVariation) {
      cartItem.variation = {
        variationId: selectedVariation.id,
        sku: selectedVariation.sku || undefined,
        price: displayPrice,
        attributes: selectedVariation.attributes.map(a => ({
          name: a.attribute_name,
          value: a.value,
          color_code: a.color_code,
        })),
      }
    }

    addToCart(cartItem)
  }

  return (
    <div dir={dir}>
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center text-sm text-muted-foreground">
            <Link href="/store" className="hover:text-primary transition-colors">
              {locale === "en" ? "Store" : "المتجر"}
            </Link>
            <ChevronRight className={cn("w-4 h-4 mx-1", dir === "rtl" && "rotate-180")} />
            <Link href="/store/products" className="hover:text-primary transition-colors">
              {locale === "en" ? "Products" : "المنتجات"}
            </Link>
            {product.category && (
              <>
                <ChevronRight className={cn("w-4 h-4 mx-1", dir === "rtl" && "rotate-180")} />
                <Link
                  href={`/store/products?category=${product.category.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {product.category.name}
                </Link>
              </>
            )}
            <ChevronRight className={cn("w-4 h-4 mx-1", dir === "rtl" && "rotate-180")} />
            <span className="text-foreground font-medium truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div>
              {(() => {
                const displayImages = (selectedVariation?.images?.length ? selectedVariation.images : product.images) || []
                return (
                  <>
                    <div className="aspect-square bg-card rounded-2xl border border-border/50 overflow-hidden mb-4">
                      {displayImages.length > 0 ? (
                        <img
                          src={displayImages[selectedImage] || displayImages[0]}
                          alt={product.name}
                          className="w-full h-full object-contain p-6"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <Package className="w-16 h-16" />
                        </div>
                      )}
                    </div>
                    {displayImages.length > 1 && (
                      <div className="flex gap-2 overflow-x-auto pb-2">
                        {displayImages.map((img, i) => (
                          <button
                            key={i}
                            onClick={() => setSelectedImage(i)}
                            className={cn(
                              "w-20 h-20 rounded-xl border-2 overflow-hidden flex-shrink-0 transition-all",
                              selectedImage === i
                                ? "border-primary shadow-md"
                                : "border-border/50 hover:border-primary/50"
                            )}
                          >
                            <img src={img} alt="" className="w-full h-full object-contain p-1" />
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )
              })()}
            </div>

            {/* Product Info */}
            <div>
              {/* Badges */}
              <div className="flex gap-2 mb-3">
                {product.is_new && (
                  <Badge className="bg-accent text-accent-foreground">
                    {locale === "en" ? "NEW" : "جديد"}
                  </Badge>
                )}
                {product.discount_percentage && (
                  <Badge variant="destructive">-{product.discount_percentage}%</Badge>
                )}
              </div>

              {/* Brand */}
              {product.brand && (
                <p className="text-sm text-primary font-semibold mb-1">{product.brand.name}</p>
              )}

              {/* Name */}
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={cn(
                        "w-5 h-5",
                        star <= Math.round(product.rating)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-muted-foreground/30"
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.reviews_count} {locale === "en" ? "reviews" : "تقييم"})
                </span>
              </div>

              {/* Price */}
              {(() => {
                const displayPrice = selectedVariation?.price ?? product.price
                const displayOriginalPrice = selectedVariation?.original_price ?? product.original_price
                return (
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-3xl font-bold text-foreground">
                      AED {displayPrice.toLocaleString()}
                    </span>
                    {displayOriginalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        AED {displayOriginalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                )
              })()}

              {/* Sale Badge */}
              {(product as any).on_sale && (
                <div className="mb-4">
                  <Badge className="bg-red-500 text-white px-3 py-1">
                    {locale === "en" ? "SALE" : "تخفيض"}
                  </Badge>
                </div>
              )}

              {/* Short Description */}
              {(product as any).short_description && (
                <p className="text-muted-foreground mb-4 leading-relaxed font-medium">
                  {(product as any).short_description}
                </p>
              )}

              {/* Description */}
              {product.description && (
                <div className="text-muted-foreground mb-6 leading-relaxed prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: product.description }} />
              )}

              {/* Features */}
              {features.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-foreground mb-3">
                    {locale === "en" ? "Key Features" : "الميزات الرئيسية"}
                  </h3>
                  <div className="space-y-2">
                    {features.map((f: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Attributes / Variations */}
              {product.has_variations && product.attributes && product.attributes.length > 0 && (
                <div className="mb-6 space-y-4">
                  {product.attributes.map((attr) => (
                    <div key={attr.id}>
                      <label className="block font-semibold text-foreground mb-2">{attr.name}</label>
                      {attr.type === 'color' ? (
                        <div className="flex gap-2">
                          {attr.values.map((val) => (
                            <button
                              key={val.id}
                              onClick={() => setSelectedAttributes(prev => ({...prev, [attr.id]: val.id}))}
                              className={cn(
                                "w-10 h-10 rounded-full border-2 transition-all",
                                selectedAttributes[attr.id] === val.id ? "border-primary scale-110 shadow-md" : "border-border/50 hover:border-primary/50"
                              )}
                              style={{ backgroundColor: val.color_code || '#ccc' }}
                              title={val.value}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {attr.values.map((val) => (
                            <button
                              key={val.id}
                              onClick={() => setSelectedAttributes(prev => ({...prev, [attr.id]: val.id}))}
                              className={cn(
                                "px-4 py-2 rounded-xl border text-sm font-medium transition-all",
                                selectedAttributes[attr.id] === val.id
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "bg-card text-foreground border-border/50 hover:border-primary/50"
                              )}
                            >
                              {val.value}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {selectedVariation && (
                    <div className="text-sm text-muted-foreground mt-2">
                      {selectedVariation.sku && <span>SKU: {selectedVariation.sku} · </span>}
                      <span className={selectedVariation.in_stock ? "text-accent" : "text-destructive"}>
                        {selectedVariation.in_stock ? `${selectedVariation.stock} in stock` : "Out of stock"}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Stock */}
              <div className="mb-6">
                {(() => {
                  const stockInStock = selectedVariation ? selectedVariation.in_stock : product.in_stock
                  const stockCount = selectedVariation ? selectedVariation.stock : product.stock
                  return stockInStock ? (
                    <div className="flex items-center gap-2 text-accent">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">
                        {locale === "en"
                          ? `In Stock (${stockCount} available)`
                          : `متوفر (${stockCount} متاح)`}
                      </span>
                    </div>
                  ) : (
                    <span className="text-destructive font-medium">
                      {locale === "en" ? "Out of Stock" : "غير متوفر"}
                    </span>
                  )
                })()}
              </div>

              {/* Add to Cart */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border border-border rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-muted-foreground hover:bg-muted transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-5 py-3 font-medium text-foreground min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-muted-foreground hover:bg-muted transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <Button
                  onClick={handleAddToCart}
                  disabled={!(selectedVariation ? selectedVariation.in_stock : product.in_stock)}
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <ShoppingCart className="w-5 h-5 me-2" />
                  {locale === "en" ? "Add to Cart" : "أضف للسلة"}
                </Button>
              </div>

              {/* SKU, Category, Brand, Tags */}
              <div className="text-sm text-muted-foreground space-y-1 border-t border-border pt-4">
                {product.sku && (
                  <p><span className="font-medium text-foreground">SKU:</span> {product.sku}</p>
                )}
                {product.category && (
                  <p>
                    <span className="font-medium text-foreground">{locale === "en" ? "Category:" : "الفئة:"}</span>{" "}
                    <Link href={`/store/products?category=${product.category.slug}`} className="hover:text-primary transition-colors">{product.category.name}</Link>
                  </p>
                )}
                {product.brand && (
                  <p>
                    <span className="font-medium text-foreground">{locale === "en" ? "Brand:" : "العلامة:"}</span>{" "}
                    <Link href={`/store/products?brand=${product.brand.slug}`} className="hover:text-primary transition-colors">{product.brand.name}</Link>
                  </p>
                )}
                {(product as any).weight && (
                  <p><span className="font-medium text-foreground">{locale === "en" ? "Weight:" : "الوزن:"}</span> {(product as any).weight} kg</p>
                )}
                {(product as any).dimensions && (
                  <p>
                    <span className="font-medium text-foreground">{locale === "en" ? "Dimensions:" : "الأبعاد:"}</span>{" "}
                    {[(product as any).dimensions.length, (product as any).dimensions.width, (product as any).dimensions.height].filter(Boolean).join(" × ")} cm
                  </p>
                )}
                {(product as any).tags && (product as any).tags.length > 0 && (
                  <div className="flex items-center gap-1 flex-wrap pt-1">
                    <span className="font-medium text-foreground">{locale === "en" ? "Tags:" : "الوسوم:"}</span>
                    {(product as any).tags.map((tag: any) => (
                      <Link key={tag.id} href={`/store/products?tag=${tag.slug}`} className="text-xs bg-muted hover:bg-primary/10 px-2 py-0.5 rounded-full transition-colors">
                        {tag.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications / Attributes Table */}
      {(() => {
        // Build specs from product attributes (dynamic) + legacy specifications
        const specRows: { label: string; value: string }[] = []

        // Add attributes as specs (from the Attributes system)
        if (product.attributes && product.attributes.length > 0) {
          product.attributes.forEach((attr) => {
            // If user selected a variation, show that variation's value for this attribute
            const selectedValId = selectedAttributes[attr.id]
            if (selectedValId) {
              const val = attr.values.find((v) => v.id === selectedValId)
              if (val) specRows.push({ label: attr.name, value: val.value })
            } else {
              // Show all possible values
              const allVals = attr.values.map((v) => v.value).join(", ")
              if (allVals) specRows.push({ label: attr.name, value: allVals })
            }
          })
        }

        // Add legacy specifications (if any remain)
        if (product.specifications && product.specifications.length > 0) {
          product.specifications.forEach((spec: any) => {
            specRows.push({ label: spec.label, value: spec.value })
          })
        }

        if (specRows.length === 0) return null

        return (
          <section className="py-12 bg-secondary/30">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {locale === "en" ? "Specifications" : "المواصفات"}
              </h2>
              <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
                {specRows.map((spec, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex py-4 px-6",
                      i % 2 === 0 ? "bg-card" : "bg-muted/30",
                      i < specRows.length - 1 && "border-b border-border/30"
                    )}
                  >
                    <span className="w-1/3 text-muted-foreground font-medium">{spec.label}</span>
                    <span className="w-2/3 text-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      })()}

      {/* Related Products */}
      {product.related_products && product.related_products.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8">
              {locale === "en" ? "Related Products" : "منتجات ذات صلة"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {product.related_products.map((rp) => (
                <Link
                  key={rp.id}
                  href={`/store/products/${rp.slug}`}
                  className="group"
                >
                  <Card className="overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                    <div className="aspect-square p-4 bg-muted/30">
                      <img
                        src={rp.images?.[0] || "/placeholder.svg"}
                        alt={rp.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4 border-t border-border/30">
                      <h3 className="font-medium text-foreground text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                        {rp.name}
                      </h3>
                      <p className="text-primary font-bold">AED {rp.price.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      {/* Upsells - You May Also Like */}
      {(product as any).upsells && (product as any).upsells.length > 0 && (
        <section className="py-12 lg:py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8">
              {locale === "en" ? "You May Also Like" : "قد يعجبك أيضاً"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {(product as any).upsells.map((up: any) => (
                <Link key={up.id} href={`/store/products/${up.slug}`} className="group">
                  <Card className="overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                    <div className="aspect-square p-4 bg-muted/30">
                      <img src={up.images?.[0] || "/placeholder.svg"} alt={up.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <CardContent className="p-4 border-t border-border/30">
                      <h3 className="font-medium text-foreground text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">{up.name}</h3>
                      <p className="text-primary font-bold">AED {up.price.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Crosssells - Frequently Bought Together */}
      {(product as any).crosssells && (product as any).crosssells.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8">
              {locale === "en" ? "Frequently Bought Together" : "يُشترى عادةً معاً"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {(product as any).crosssells.map((cs: any) => (
                <Link key={cs.id} href={`/store/products/${cs.slug}`} className="group">
                  <Card className="overflow-hidden border-border/50 hover:border-accent/30 hover:shadow-xl transition-all duration-300">
                    <div className="aspect-square p-4 bg-muted/30">
                      <img src={cs.images?.[0] || "/placeholder.svg"} alt={cs.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <CardContent className="p-4 border-t border-border/30">
                      <h3 className="font-medium text-foreground text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">{cs.name}</h3>
                      <p className="text-primary font-bold">AED {cs.price.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
