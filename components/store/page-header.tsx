"use client"

import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { ChevronRight, ChevronLeft } from "lucide-react"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageHeaderProps {
  title: string
  subtitle?: string
  breadcrumbs?: BreadcrumbItem[]
  variant?: "default" | "gradient" | "minimal"
}

export function PageHeader({ 
  title, 
  subtitle, 
  breadcrumbs = [],
  variant = "default" 
}: PageHeaderProps) {
  const { dir } = useI18n()
  const isRTL = dir === "rtl"
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        variant === "gradient" && "bg-gradient-to-br from-primary via-primary/95 to-primary/90",
        variant === "default" && "bg-primary",
        variant === "minimal" && "bg-muted/50 border-b"
      )}
    >
      {/* Background Pattern */}
      {variant !== "minimal" && (
        <div className="absolute inset-0 opacity-10">
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
        </div>
      )}

      <div className="container mx-auto px-4 relative">
        <div className={cn(
          "pt-24 pb-8 sm:pt-28 sm:pb-10 md:pt-32 md:pb-16",
          variant === "minimal" && "pt-20 pb-6 sm:pt-24 sm:pb-8 md:pt-28 md:pb-10"
        )}>
          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <nav className="flex items-center gap-2 mb-6 text-sm">
              {breadcrumbs.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  {index > 0 && (
                    <ChevronIcon className={cn(
                      "w-4 h-4",
                      variant === "minimal" ? "text-muted-foreground" : "text-primary-foreground/60"
                    )} />
                  )}
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={cn(
                        "transition-colors",
                        variant === "minimal" 
                          ? "text-muted-foreground hover:text-foreground" 
                          : "text-primary-foreground/70 hover:text-primary-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className={cn(
                      variant === "minimal" ? "text-foreground font-medium" : "text-primary-foreground font-medium"
                    )}>
                      {item.label}
                    </span>
                  )}
                </div>
              ))}
            </nav>
          )}

          {/* Title & Subtitle */}
          <div className="max-w-3xl">
            <h1 className={cn(
              "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance",
              variant === "minimal" ? "text-foreground" : "text-primary-foreground"
            )}>
              {title}
            </h1>
            {subtitle && (
              <p className={cn(
                "mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-pretty",
                variant === "minimal" ? "text-muted-foreground" : "text-primary-foreground/80"
              )}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
