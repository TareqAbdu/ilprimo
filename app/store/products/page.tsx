"use client"

import { useState, useMemo, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store/context"
import { products, categories, brands } from "@/lib/store/products"
import type { FilterState, SortOption, Product } from "@/lib/store/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { fetchProducts, fetchCategories, fetchBrands, type ApiProduct } from "@/lib/api"
import { 
  Filter, 
  Star, 
  ShoppingCart, 
  Grid3X3, 
  LayoutList, 
  X,
  SlidersHorizontal,
  Check,
  Eye,
  Heart
} from "lucide-react"
import { PageHeader } from "@/components/store/page-header"
import { Preloader, SkeletonGrid } from "@/components/preloader"

export default function ProductsPage() {
  const { locale, t } = useI18n()
  const { addToCart, cart } = useStore()
  const isRTL = locale === "ar"
  
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<SortOption>("featured")
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    brands: [],
    priceRange: [0, 3000],
    rating: null,
    inStock: false,
    onSale: false,
  })
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  
  const [allProducts, setAllProducts] = useState(products)
  const [allCategories, setAllCategories] = useState(categories)
  const [allBrands, setAllBrands] = useState(brands)
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    setDataLoading(true)
    Promise.all([
      fetchProducts({ lang: locale, per_page: 100 }),
      fetchCategories(locale),
      fetchBrands(),
    ]).then(([productsRes, cats, brnds]) => {
      if (productsRes.data.length > 0) {
        setAllProducts(productsRes.data.map((p: any) => ({
          id: String(p.id),
          slug: p.slug || String(p.id),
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
        })))
      }
      if (cats.length > 0) {
        setAllCategories(cats.map((c: any) => ({
          id: c.slug,
          nameEn: c.name,
          nameAr: c.name,
          icon: "📦",
        })))
      }
      if (brnds.length > 0) {
        setAllBrands(brnds.map((b: any) => b.name))
      }
    }).catch((err) => {
      console.warn("Products API failed, using fallback:", err)
    }).finally(() => {
      setDataLoading(false)
    })
  }, [locale])

  const maxPrice = Math.max(...allProducts.map(p => p.price), 3000)
  
  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...allProducts]
    
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category))
    }
    
    if (filters.brands.length > 0) {
      result = result.filter(p => filters.brands.includes(p.brand))
    }
    
    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1])
    
    if (filters.rating) {
      result = result.filter(p => p.rating >= filters.rating!)
    }
    
    if (filters.inStock) {
      result = result.filter(p => p.stock > 0)
    }
    
    if (filters.onSale) {
      result = result.filter(p => p.discount && p.discount > 0)
    }
    
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      case "name-asc":
        result.sort((a, b) => (locale === "ar" ? a.nameAr : a.nameEn).localeCompare(locale === "ar" ? b.nameAr : b.nameEn))
        break
      case "name-desc":
        result.sort((a, b) => (locale === "ar" ? b.nameAr : b.nameEn).localeCompare(locale === "ar" ? a.nameAr : a.nameEn))
        break
      case "featured":
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
    }
    
    return result
  }, [filters, sortBy, locale, allProducts])
  
  const clearFilters = () => {
    setFilters({
      categories: [],
      brands: [],
      priceRange: [0, maxPrice],
      rating: null,
      inStock: false,
      onSale: false,
    })
  }
  
  const activeFiltersCount = 
    filters.categories.length + 
    filters.brands.length + 
    (filters.rating ? 1 : 0) + 
    (filters.inStock ? 1 : 0) + 
    (filters.onSale ? 1 : 0) +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice ? 1 : 0)
  
  const handleAddToCart = (product: Product) => {
    addToCart({ product, quantity: 1 })
  }
  
  const isInCart = (productId: string) => {
    return cart.some(item => item.product.id === productId)
  }
  
  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-muted-foreground">
          {t("store.category")}
        </h3>
        <div className="space-y-3">
          {allCategories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-3">
              <Checkbox
                id={`cat-${cat.id}`}
                checked={filters.categories.includes(cat.id)}
                onCheckedChange={(checked) => {
                  setFilters(prev => ({
                    ...prev,
                    categories: checked 
                      ? [...prev.categories, cat.id]
                      : prev.categories.filter(c => c !== cat.id)
                  }))
                }}
              />
              <Label htmlFor={`cat-${cat.id}`} className="text-sm cursor-pointer flex-1">
                {locale === "ar" ? cat.nameAr : cat.nameEn}
              </Label>
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      {/* Brands */}
      <div>
        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-muted-foreground">
          {t("store.brand")}
        </h3>
        <div className="space-y-3">
          {allBrands.map((brand) => (
            <div key={brand} className="flex items-center gap-3">
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brands.includes(brand)}
                onCheckedChange={(checked) => {
                  setFilters(prev => ({
                    ...prev,
                    brands: checked 
                      ? [...prev.brands, brand]
                      : prev.brands.filter(b => b !== brand)
                  }))
                }}
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm cursor-pointer flex-1">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-muted-foreground">
          {t("store.price")}
        </h3>
        <div className="px-1">
          <Slider
            value={filters.priceRange}
            min={0}
            max={maxPrice}
            step={50}
            onValueChange={(value) => {
              setFilters(prev => ({ ...prev, priceRange: value as [number, number] }))
            }}
            className="mb-4"
          />
          <div className="flex justify-between text-sm">
            <span className="px-3 py-1.5 bg-muted rounded-md font-medium">
              AED {filters.priceRange[0]}
            </span>
            <span className="px-3 py-1.5 bg-muted rounded-md font-medium">
              AED {filters.priceRange[1]}
            </span>
          </div>
        </div>
      </div>
      
      <Separator />
      
      {/* Rating */}
      <div>
        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-muted-foreground">
          {t("store.rating")}
        </h3>
        <div className="space-y-3">
          {[4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-3">
              <Checkbox
                id={`rating-${rating}`}
                checked={filters.rating === rating}
                onCheckedChange={(checked) => {
                  setFilters(prev => ({ ...prev, rating: checked ? rating : null }))
                }}
              />
              <Label htmlFor={`rating-${rating}`} className="flex items-center gap-1.5 text-sm cursor-pointer">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"
                    )}
                  />
                ))}
                <span className="text-muted-foreground ms-1">{locale === "ar" ? "وأعلى" : "& up"}</span>
              </Label>
            </div>
          ))}
        </div>
      </div>
      
      <Separator />
      
      {/* Stock & Sale */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Checkbox
            id="inStock"
            checked={filters.inStock}
            onCheckedChange={(checked) => {
              setFilters(prev => ({ ...prev, inStock: !!checked }))
            }}
          />
          <Label htmlFor="inStock" className="text-sm cursor-pointer">
            {t("store.inStock")}
          </Label>
        </div>
        <div className="flex items-center gap-3">
          <Checkbox
            id="onSale"
            checked={filters.onSale}
            onCheckedChange={(checked) => {
              setFilters(prev => ({ ...prev, onSale: !!checked }))
            }}
          />
          <Label htmlFor="onSale" className="text-sm cursor-pointer">
            {t("store.onSale")}
          </Label>
        </div>
      </div>
      
      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <>
          <Separator />
          <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
            <X className="h-4 w-4 me-2" />
            {t("store.clearFilters")} ({activeFiltersCount})
          </Button>
        </>
      )}
    </div>
  )
  
  // Product Card Component - Simple & Modern
  const ProductCard = ({ product }: { product: Product }) => (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
      {/* Image Container */}
      <Link href={`/store/products/${product.slug || product.id}`} className="block relative">
        <div className="relative aspect-square bg-muted/50 overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={locale === "ar" ? product.nameAr : product.nameEn}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        {/* Discount Badge */}
        {product.discount && (
          <span className="absolute top-3 start-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            -{product.discount}%
          </span>
        )}
        
        {/* New Badge */}
        {product.isNew && !product.discount && (
          <span className="absolute top-3 start-3 bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full">
            {locale === "ar" ? "جديد" : "NEW"}
          </span>
        )}
      </Link>
      
      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Brand */}
        <span className="text-xs text-muted-foreground uppercase tracking-wider">
          {product.brand}
        </span>
        
        {/* Title */}
        <Link href={`/store/products/${product.slug || product.id}`}>
          <h3 className="font-medium text-foreground line-clamp-2 leading-snug hover:text-primary transition-colors">
            {locale === "ar" ? product.nameAr : product.nameEn}
          </h3>
        </Link>
        
        {/* Rating - Simplified */}
        <div className="flex items-center gap-1.5">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>
        
        {/* Price & Cart */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-lg font-bold text-foreground">
              AED {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through ms-2">
                {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          
          <Button
            size="icon"
            variant={isInCart(product.id) ? "default" : "outline"}
            className={cn(
              "h-10 w-10 rounded-full shrink-0 transition-all",
              isInCart(product.id) 
                ? "bg-primary text-primary-foreground" 
                : "bg-transparent hover:bg-primary hover:text-primary-foreground hover:border-primary"
            )}
            onClick={(e) => {
              e.preventDefault()
              handleAddToCart(product)
            }}
            disabled={product.stock === 0}
          >
            {isInCart(product.id) ? (
              <Check className="h-4 w-4" />
            ) : (
              <ShoppingCart className="h-4 w-4" />
            )}
          </Button>
        </div>
        
        {/* Stock Warning */}
        {product.stock === 0 && (
          <span className="text-xs text-red-500 font-medium">
            {t("store.outOfStock")}
          </span>
        )}
      </div>
    </div>
  )
  
  // List View Product Card - Simple & Modern
  const ProductListCard = ({ product }: { product: Product }) => (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        <Link href={`/store/products/${product.slug || product.id}`} className="relative w-full sm:w-48 aspect-square sm:aspect-auto bg-muted/50 overflow-hidden flex-shrink-0">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={locale === "ar" ? product.nameAr : product.nameEn}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.discount && (
            <span className="absolute top-3 start-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              -{product.discount}%
            </span>
          )}
        </Link>
        
        {/* Content */}
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">{product.brand}</span>
            <Link href={`/store/products/${product.slug || product.id}`}>
              <h3 className="font-medium text-lg hover:text-primary transition-colors">
                {locale === "ar" ? product.nameAr : product.nameEn}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {locale === "ar" ? product.descriptionAr : product.descriptionEn}
            </p>
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-xs text-muted-foreground">({product.reviews})</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
            <div>
              <span className="text-xl font-bold text-foreground">AED {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through ms-2">
                  {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <Button
              onClick={(e) => {
                e.preventDefault()
                handleAddToCart(product)
              }}
              disabled={product.stock === 0}
              className={cn(
                isInCart(product.id) && "bg-primary"
              )}
            >
              {isInCart(product.id) ? (
                <>
                  <Check className="h-4 w-4 me-2" />
                  {locale === "ar" ? "في السلة" : "In Cart"}
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4 me-2" />
                  {t("store.addToCart")}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
  
  return (
    <>
      {/* Page Header */}
      <PageHeader
        title={t("store.products")}
        subtitle={locale === "ar" 
          ? "اكتشف مجموعتنا الواسعة من أنظمة الأمان والشبكات"
          : "Discover our wide range of security and networking solutions"
        }
        breadcrumbs={[
          { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
          { label: locale === "ar" ? "المتجر" : "Store", href: "/store" },
          { label: t("store.products") },
        ]}
        variant="gradient"
      />

      <div className="py-8 lg:py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* Results Count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              {locale === "ar" 
                ? `عرض ${filteredProducts.length} منتج من ${allProducts.length}`
                : `Showing ${filteredProducts.length} of ${allProducts.length} products`
              }
            </p>
          </div>
        
          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="sticky top-24 border rounded-xl p-6 bg-card shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold text-lg flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    {t("store.filters")}
                  </h2>
                  {activeFiltersCount > 0 && (
                    <Badge variant="secondary">{activeFiltersCount}</Badge>
                  )}
                </div>
                <FilterSidebar />
              </div>
            </aside>
          
            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 bg-muted/50 rounded-xl">
                {/* Mobile Filter Button */}
                <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden bg-background">
                      <SlidersHorizontal className="h-4 w-4 me-2" />
                      {t("store.filters")}
                      {activeFiltersCount > 0 && (
                        <Badge variant="secondary" className="ms-2">{activeFiltersCount}</Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side={isRTL ? "right" : "left"} className="w-80">
                    <SheetHeader>
                      <SheetTitle className="flex items-center gap-2">
                        <Filter className="h-5 w-5" />
                        {t("store.filters")}
                      </SheetTitle>
                    </SheetHeader>
                    <div className="mt-6 overflow-y-auto max-h-[calc(100vh-120px)]">
                      <FilterSidebar />
                    </div>
                  </SheetContent>
                </Sheet>
              
                {/* Sort & View */}
                <div className="flex items-center gap-3 ms-auto">
                  <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                    <SelectTrigger className="w-[180px] bg-background">
                      <SelectValue placeholder={t("store.sortBy")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">{t("store.featured")}</SelectItem>
                      <SelectItem value="newest">{t("store.newest")}</SelectItem>
                      <SelectItem value="price-low">{t("store.priceLowHigh")}</SelectItem>
                      <SelectItem value="price-high">{t("store.priceHighLow")}</SelectItem>
                      <SelectItem value="rating">{t("store.topRated")}</SelectItem>
                      <SelectItem value="name-asc">{t("store.nameAZ")}</SelectItem>
                      <SelectItem value="name-desc">{t("store.nameZA")}</SelectItem>
                    </SelectContent>
                  </Select>
                
                  <div className="hidden sm:flex items-center bg-background border rounded-lg p-1">
                    <Button
                      variant={viewMode === "grid" ? "secondary" : "ghost"}
                      size="icon"
                      onClick={() => setViewMode("grid")}
                      className="h-8 w-8"
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "secondary" : "ghost"}
                      size="icon"
                      onClick={() => setViewMode("list")}
                      className="h-8 w-8"
                    >
                      <LayoutList className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            
              {/* Products Grid/List */}
              {dataLoading ? (
                <SkeletonGrid count={8} columns={4} />
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                    <ShoppingCart className="h-10 w-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{t("store.noProducts")}</h3>
                  <p className="text-muted-foreground mb-6 max-w-md mx-auto">{t("store.noProductsDesc")}</p>
                  <Button onClick={clearFilters} size="lg">
                    <X className="h-4 w-4 me-2" />
                    {t("store.clearFilters")}
                  </Button>
                </div>
              ) : viewMode === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProducts.map((product) => (
                    <ProductListCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            
              {/* Results Count */}
              {filteredProducts.length > 0 && (
                <div className="text-center mt-8 text-sm text-muted-foreground">
                  {locale === "ar" 
                    ? `عرض ${filteredProducts.length} منتج`
                    : `Showing ${filteredProducts.length} products`
                  }
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
