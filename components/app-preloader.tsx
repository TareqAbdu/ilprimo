"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * Full-screen app preloader that shows on first load.
 * Fades out once the app is ready.
 */
export function AppPreloader() {
  const [visible, setVisible] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Start fade out after a short delay
    const timer = setTimeout(() => {
      setFadeOut(true)
    }, 800)

    // Remove from DOM after animation
    const removeTimer = setTimeout(() => {
      setVisible(false)
    }, 1300)

    return () => {
      clearTimeout(timer)
      clearTimeout(removeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-[99999] bg-background flex flex-col items-center justify-center transition-opacity duration-500",
        fadeOut && "opacity-0 pointer-events-none"
      )}
    >
      {/* Logo */}
      <div className="relative mb-8 animate-pulse">
        <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-bold text-2xl tracking-wider">IL</span>
        </div>
      </div>

      {/* Spinner */}
      <div className="relative w-12 h-12 mb-6">
        <div className="absolute inset-0 rounded-full border-4 border-primary/10" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
      </div>

      {/* Brand name */}
      <p className="text-foreground font-semibold text-lg tracking-wide">
        ILPRIMO <span className="text-primary">For Tech</span>
      </p>
      <p className="text-muted-foreground text-sm mt-1 animate-pulse">
        Loading...
      </p>
    </div>
  )
}
