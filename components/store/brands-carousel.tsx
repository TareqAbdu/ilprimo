"use client"

import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"

const brandData = [
  { id: "hikvision", name: "Hikvision", image: "/images/brands/hikvision.jpg" },
  { id: "dahua", name: "Dahua", image: "/images/brands/dahua.jpg" },
  { id: "zkteco", name: "ZKTeco", image: "/images/brands/zkteco.jpg" },
  { id: "ubiquiti", name: "Ubiquiti", image: "/images/brands/ubiquiti.jpg" },
  { id: "cisco", name: "Cisco", image: "/images/brands/cisco.jpg" },
  { id: "yealink", name: "Yealink", image: "/images/brands/yealink.jpg" },
]

export function BrandsCarousel() {
  const { locale } = useI18n()
  const isRTL = locale === "ar"
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScrollButtons()
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener("scroll", checkScrollButtons)
      return () => container.removeEventListener("scroll", checkScrollButtons)
    }
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300
      const newScrollLeft = scrollContainerRef.current.scrollLeft + 
        (direction === "left" ? -scrollAmount : scrollAmount)
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth"
      })
    }
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-3">
            {locale === "ar" ? "العلامات التجارية الرائدة" : "Leading Brands"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {locale === "ar" 
              ? "نوفر منتجات من أفضل العلامات التجارية العالمية في مجال الأمن والشبكات"
              : "We provide products from the world's best security and networking brands"
            }
          </p>
        </div>
        
        <div className="relative">
          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className={cn(
              "absolute top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-sm shadow-lg border-border/50 hover:bg-background",
              isRTL ? "-right-4 md:-right-6" : "-left-4 md:-left-6",
              !canScrollLeft && "opacity-0 pointer-events-none"
            )}
            onClick={() => scroll("left")}
          >
            <ChevronLeft className={cn("h-5 w-5", isRTL && "rotate-180")} />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className={cn(
              "absolute top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-sm shadow-lg border-border/50 hover:bg-background",
              isRTL ? "-left-4 md:-left-6" : "-right-4 md:-right-6",
              !canScrollRight && "opacity-0 pointer-events-none"
            )}
            onClick={() => scroll("right")}
          >
            <ChevronRight className={cn("h-5 w-5", isRTL && "rotate-180")} />
          </Button>
          
          {/* Carousel Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {brandData.map((brand) => (
              <Link
                key={brand.id}
                href={`/store/products?brand=${brand.name}`}
                className="group flex-shrink-0 w-[180px] md:w-[200px]"
              >
                <div className="bg-card rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 p-6 h-[140px] flex flex-col items-center justify-center">
                  <div className="relative w-full h-16 mb-3">
                    <Image
                      src={brand.image || "/placeholder.svg"}
                      alt={brand.name}
                      fill
                      className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                    {brand.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        {/* View All Button */}
        <div className="text-center mt-8">
          <Button variant="outline" asChild>
            <Link href="/store/products">
              {locale === "ar" ? "تصفح جميع المنتجات" : "Browse All Products"}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
