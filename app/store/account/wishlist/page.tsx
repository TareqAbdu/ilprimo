"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { products } from "@/lib/store/products"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/store/page-header"
import { AccountSidebar } from "@/components/store/account-sidebar"
import { 
  Heart, 
  ShoppingCart, 
  Trash2, 
  ShoppingBag,
  Star
} from "lucide-react"

export default function WishlistPage() {
  const { locale, t } = useI18n()
  const router = useRouter()
  const { user, authLoading, addToCart } = useStore()
  
  // Mock wishlist - in production this would come from user state/API
  const [wishlist, setWishlist] = useState(products.slice(0, 4).map(p => p.id))
  
  const wishlistProducts = products.filter(p => wishlist.includes(p.id))
  
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/store/auth/login?redirect=/store/account/wishlist")
    }
  }, [authLoading, user, router])

  if (authLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>
  if (!user) return null
  
  const removeFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(id => id !== productId))
  }
  
  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: locale === "ar" ? product.nameAr : product.nameEn,
      price: product.price,
      quantity: 1,
      image: product.image
    })
  }
  
  return (
    <>
      <PageHeader
        title={locale === "ar" ? "قائمة المفضلة" : "My Wishlist"}
        subtitle={locale === "ar" 
          ? `${wishlistProducts.length} منتج في المفضلة`
          : `${wishlistProducts.length} items in your wishlist`
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.myAccount"), href: "/store/account" },
          { label: locale === "ar" ? "المفضلة" : "Wishlist" },
        ]}
        variant="gradient"
      />

      <div className="py-8 lg:py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-1">
                <AccountSidebar />
              </div>
              
              {/* Main Content */}
              <div className="lg:col-span-3">
                {wishlistProducts.length === 0 ? (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-12 text-center">
                      <Heart className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                      <h2 className="text-xl font-semibold mb-2">
                        {locale === "ar" ? "قائمة المفضلة فارغة" : "Your wishlist is empty"}
                      </h2>
                      <p className="text-muted-foreground mb-6">
                        {locale === "ar" 
                          ? "لم تقم بإضافة أي منتجات للمفضلة بعد"
                          : "You haven't added any items to your wishlist yet"
                        }
                      </p>
                      <Button asChild>
                        <Link href="/store/products">
                          <ShoppingBag className="h-4 w-4 me-2" />
                          {t("store.continueShopping")}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {wishlistProducts.map((product) => (
                      <Card key={product.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            {/* Product Image */}
                            <Link href={`/store/products/${product.id}`} className="shrink-0">
                              <div className="relative w-24 h-24 bg-muted rounded-lg overflow-hidden">
                                <Image
                                  src={product.image || "/placeholder.svg"}
                                  alt={locale === "ar" ? product.nameAr : product.nameEn}
                                  fill
                                  className="object-contain p-2"
                                />
                              </div>
                            </Link>
                            
                            {/* Product Info */}
                            <div className="flex-1 min-w-0">
                              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                                {product.brand}
                              </span>
                              <Link href={`/store/products/${product.id}`}>
                                <h3 className="font-medium hover:text-primary transition-colors line-clamp-2">
                                  {locale === "ar" ? product.nameAr : product.nameEn}
                                </h3>
                              </Link>
                              <div className="flex items-center gap-1.5 mt-1">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                <span className="text-sm">{product.rating}</span>
                              </div>
                              <div className="mt-2">
                                <span className="text-lg font-bold">
                                  AED {product.price.toLocaleString()}
                                </span>
                                {product.originalPrice && (
                                  <span className="text-sm text-muted-foreground line-through ms-2">
                                    {product.originalPrice.toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            {/* Actions */}
                            <div className="flex flex-col gap-2 shrink-0">
                              <Button
                                size="sm"
                                onClick={() => handleAddToCart(product)}
                                disabled={product.stock === 0}
                              >
                                <ShoppingCart className="h-4 w-4 me-2" />
                                {t("store.addToCart")}
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-destructive hover:text-destructive hover:bg-destructive/10 bg-transparent"
                                onClick={() => removeFromWishlist(product.id)}
                              >
                                <Trash2 className="h-4 w-4 me-2" />
                                {locale === "ar" ? "إزالة" : "Remove"}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
