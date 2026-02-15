"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface AnimatedBackgroundProps {
  className?: string
  variant?: "hero" | "section"
}

export function AnimatedBackground({ className, variant = "hero" }: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []
    let scanLines: ScanLine[] = []
    let gridNodes: GridNode[] = []

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initElements()
    }

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number

      constructor(canvasWidth: number, canvasHeight: number) {
        this.x = Math.random() * canvasWidth
        this.y = Math.random() * canvasHeight
        this.size = Math.random() * 2 + 1
        this.speedX = (Math.random() - 0.5) * 0.5
        this.speedY = (Math.random() - 0.5) * 0.5
        this.opacity = Math.random() * 0.5 + 0.2
      }

      update(canvasWidth: number, canvasHeight: number) {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x < 0) this.x = canvasWidth
        if (this.x > canvasWidth) this.x = 0
        if (this.y < 0) this.y = canvasHeight
        if (this.y > canvasHeight) this.y = 0
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    class ScanLine {
      y: number
      speed: number
      width: number
      canvasHeight: number
      delay: number
      active: boolean

      constructor(canvasWidth: number, canvasHeight: number) {
        this.canvasHeight = canvasHeight
        this.y = -50
        this.speed = 2 + Math.random() * 2
        this.width = canvasWidth
        this.delay = Math.random() * 3000
        this.active = false
        
        setTimeout(() => {
          this.active = true
        }, this.delay)
      }

      update() {
        if (!this.active) return
        this.y += this.speed
        if (this.y > this.canvasHeight + 50) {
          this.y = -50
          this.active = false
          setTimeout(() => {
            this.active = true
          }, 2000 + Math.random() * 3000)
        }
      }

      draw(ctx: CanvasRenderingContext2D, canvasWidth: number) {
        if (!this.active) return
        const gradient = ctx.createLinearGradient(0, this.y - 30, 0, this.y + 30)
        gradient.addColorStop(0, "rgba(30, 132, 73, 0)")
        gradient.addColorStop(0.5, "rgba(30, 132, 73, 0.3)")
        gradient.addColorStop(1, "rgba(30, 132, 73, 0)")
        
        ctx.fillStyle = gradient
        ctx.fillRect(0, this.y - 30, canvasWidth, 60)
        
        // Main scan line
        ctx.strokeStyle = "rgba(30, 132, 73, 0.8)"
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(0, this.y)
        ctx.lineTo(canvasWidth, this.y)
        ctx.stroke()
      }
    }

    class GridNode {
      x: number
      y: number
      connections: number[]
      pulsePhase: number
      pulseSpeed: number

      constructor(x: number, y: number) {
        this.x = x
        this.y = y
        this.connections = []
        this.pulsePhase = Math.random() * Math.PI * 2
        this.pulseSpeed = 0.02 + Math.random() * 0.02
      }

      update() {
        this.pulsePhase += this.pulseSpeed
      }

      draw(ctx: CanvasRenderingContext2D, nodes: GridNode[]) {
        const pulse = (Math.sin(this.pulsePhase) + 1) / 2
        const opacity = 0.1 + pulse * 0.3

        // Draw connections
        this.connections.forEach(index => {
          const other = nodes[index]
          if (other) {
            ctx.strokeStyle = `rgba(74, 44, 122, ${opacity * 0.3})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(this.x, this.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
          }
        })

        // Draw node
        ctx.fillStyle = `rgba(74, 44, 122, ${opacity})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, 3 + pulse * 2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Camera scanning effect
    class CameraViewfinder {
      x: number
      y: number
      targetX: number
      targetY: number
      size: number
      canvasWidth: number
      canvasHeight: number
      moveTimer: number

      constructor(canvasWidth: number, canvasHeight: number) {
        this.canvasWidth = canvasWidth
        this.canvasHeight = canvasHeight
        this.size = 80
        this.x = canvasWidth / 2
        this.y = canvasHeight / 2
        this.targetX = this.x
        this.targetY = this.y
        this.moveTimer = 0
      }

      update() {
        this.moveTimer++
        if (this.moveTimer > 120) {
          this.targetX = 100 + Math.random() * (this.canvasWidth - 200)
          this.targetY = 100 + Math.random() * (this.canvasHeight - 200)
          this.moveTimer = 0
        }

        this.x += (this.targetX - this.x) * 0.02
        this.y += (this.targetY - this.y) * 0.02
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.strokeStyle = "rgba(30, 132, 73, 0.6)"
        ctx.lineWidth = 2

        // Corners
        const cornerSize = 15
        
        // Top-left
        ctx.beginPath()
        ctx.moveTo(this.x - this.size, this.y - this.size + cornerSize)
        ctx.lineTo(this.x - this.size, this.y - this.size)
        ctx.lineTo(this.x - this.size + cornerSize, this.y - this.size)
        ctx.stroke()

        // Top-right
        ctx.beginPath()
        ctx.moveTo(this.x + this.size - cornerSize, this.y - this.size)
        ctx.lineTo(this.x + this.size, this.y - this.size)
        ctx.lineTo(this.x + this.size, this.y - this.size + cornerSize)
        ctx.stroke()

        // Bottom-left
        ctx.beginPath()
        ctx.moveTo(this.x - this.size, this.y + this.size - cornerSize)
        ctx.lineTo(this.x - this.size, this.y + this.size)
        ctx.lineTo(this.x - this.size + cornerSize, this.y + this.size)
        ctx.stroke()

        // Bottom-right
        ctx.beginPath()
        ctx.moveTo(this.x + this.size - cornerSize, this.y + this.size)
        ctx.lineTo(this.x + this.size, this.y + this.size)
        ctx.lineTo(this.x + this.size, this.y + this.size - cornerSize)
        ctx.stroke()

        // Center crosshair
        ctx.strokeStyle = "rgba(30, 132, 73, 0.4)"
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(this.x - 10, this.y)
        ctx.lineTo(this.x + 10, this.y)
        ctx.moveTo(this.x, this.y - 10)
        ctx.lineTo(this.x, this.y + 10)
        ctx.stroke()

        // Center dot
        ctx.fillStyle = "rgba(30, 132, 73, 0.8)"
        ctx.beginPath()
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    let cameraViewfinder: CameraViewfinder

    const initElements = () => {
      particles = []
      scanLines = []
      gridNodes = []

      // Create particles
      const particleCount = Math.floor((canvas.width * canvas.height) / 15000)
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height))
      }

      // Create scan lines
      for (let i = 0; i < 2; i++) {
        scanLines.push(new ScanLine(canvas.width, canvas.height))
      }

      // Create grid nodes
      const gridSpacing = 100
      const cols = Math.ceil(canvas.width / gridSpacing)
      const rows = Math.ceil(canvas.height / gridSpacing)
      
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const node = new GridNode(
            i * gridSpacing + (Math.random() - 0.5) * 30,
            j * gridSpacing + (Math.random() - 0.5) * 30
          )
          
          const index = gridNodes.length
          // Connect to adjacent nodes
          if (i > 0) node.connections.push(index - rows)
          if (j > 0) node.connections.push(index - 1)
          
          gridNodes.push(node)
        }
      }

      // Camera viewfinder
      cameraViewfinder = new CameraViewfinder(canvas.width, canvas.height)
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw and update grid nodes
      gridNodes.forEach(node => {
        node.update()
        node.draw(ctx, gridNodes)
      })

      // Draw and update particles
      particles.forEach(particle => {
        particle.update(canvas.width, canvas.height)
        particle.draw(ctx)
      })

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Draw scan lines
      scanLines.forEach(line => {
        line.update()
        line.draw(ctx, canvas.width)
      })

      // Camera viewfinder
      if (cameraViewfinder) {
        cameraViewfinder.update()
        cameraViewfinder.draw(ctx)
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={cn(
        "absolute inset-0 w-full h-full pointer-events-none",
        variant === "hero" ? "z-[5]" : "z-0",
        className
      )}
    />
  )
}
