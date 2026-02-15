"use client"

import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

interface PreloaderProps {
  className?: string
  fullScreen?: boolean
  size?: "sm" | "md" | "lg"
  text?: string
}

export function Preloader({ className, fullScreen = false, size = "md", text }: PreloaderProps) {
  const { locale } = useI18n()
  const defaultText = locale === "ar" ? "جارٍ التحميل..." : "Loading..."

  const sizeMap = {
    sm: "w-6 h-6 border-2",
    md: "w-10 h-10 border-3",
    lg: "w-16 h-16 border-4",
  }

  const logoSizeMap = {
    sm: "w-8 h-8",
    md: "w-14 h-14",
    lg: "w-24 h-24",
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4",
        fullScreen && "fixed inset-0 z-[9999] bg-background/95 backdrop-blur-sm",
        !fullScreen && "py-16",
        className
      )}
    >
      {/* Animated Logo / Spinner */}
      <div className="relative">
        <div
          className={cn(
            "rounded-full border-primary/20 border-t-primary animate-spin",
            sizeMap[size]
          )}
        />
        {size === "lg" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={cn("text-primary font-bold text-xs tracking-widest animate-pulse")}>
              IL
            </div>
          </div>
        )}
      </div>

      {/* Loading text */}
      {(text || size !== "sm") && (
        <p className={cn(
          "text-muted-foreground animate-pulse",
          size === "sm" && "text-xs",
          size === "md" && "text-sm",
          size === "lg" && "text-base font-medium",
        )}>
          {text || defaultText}
        </p>
      )}
    </div>
  )
}

/**
 * Skeleton placeholders for content loading
 */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-border/50 overflow-hidden bg-card animate-pulse", className)}>
      <div className="aspect-square bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-1/2" />
        <div className="h-5 bg-muted rounded w-1/3" />
      </div>
    </div>
  )
}

export function SkeletonGrid({ count = 6, columns = 3, className }: { count?: number; columns?: number; className?: string }) {
  return (
    <div className={cn(
      "grid gap-6",
      columns === 2 && "sm:grid-cols-2",
      columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
      columns === 4 && "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
      className
    )}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}

export function SkeletonHero() {
  return (
    <div className="animate-pulse">
      <div className="relative pt-32 pb-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="h-12 bg-muted rounded-lg w-2/3 mx-auto" />
            <div className="h-6 bg-muted rounded w-3/4 mx-auto" />
            <div className="flex gap-4 justify-center">
              <div className="h-12 w-40 bg-muted rounded-lg" />
              <div className="h-12 w-40 bg-muted rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SkeletonProductDetail() {
  return (
    <div className="animate-pulse">
      <div className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="h-4 w-64 bg-muted rounded" />
        </div>
      </div>
      <section className="py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="aspect-square bg-muted rounded-2xl" />
            <div className="space-y-4">
              <div className="h-4 w-24 bg-muted rounded" />
              <div className="h-8 w-3/4 bg-muted rounded" />
              <div className="flex gap-1">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="w-5 h-5 bg-muted rounded" />)}</div>
              <div className="h-10 w-1/3 bg-muted rounded" />
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded w-full" />
                <div className="h-4 bg-muted rounded w-5/6" />
                <div className="h-4 bg-muted rounded w-4/6" />
              </div>
              <div className="h-12 bg-muted rounded-xl w-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
