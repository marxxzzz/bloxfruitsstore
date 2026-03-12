"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Zap } from "lucide-react"

const LOGO_URL = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%282%29-8201tEMp3fRnGQWT2eYtqjxV0cS8jw.png"
const BG_URL = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/background-image-726cbe18-4F6xUqp8dvftQVYzSwMBkIxmirRYWy.png"

export function HeroSection() {
  const [count, setCount] = useState(0)
  const target = 50000

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image src={BG_URL} alt="" fill className="object-cover opacity-30" priority />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-16 pt-12 text-center md:pb-24 md:pt-16">
        {/* Logo */}
        <div className="relative mb-8 h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64">
          <Image src={LOGO_URL} alt="Star Fruits" fill className="object-contain drop-shadow-2xl" priority />
        </div>

        {/* Big title like Infinity Fruits */}
        <div className="mb-4 flex items-center gap-3">
          <Zap className="h-6 w-6 text-primary" />
          <h1 className="text-5xl font-black tracking-tight text-foreground sm:text-6xl md:text-8xl">
            STAR <span className="text-primary">FRUITS</span>
          </h1>
          <Zap className="h-6 w-6 text-primary" />
        </div>

        <p className="mb-2 text-base text-muted-foreground sm:text-lg">
          As melhores contas <span className="font-bold text-primary">PERMANENTE</span> do Blox Fruits
        </p>

        {/* Divider with icon */}
        <div className="my-4 flex items-center gap-3">
          <div className="h-px w-16 bg-border" />
          <svg className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          <div className="h-px w-16 bg-border" />
        </div>

        {/* CTA Button */}
        <a
          href="#contas-perm"
          className="my-4 flex items-center gap-3 rounded-lg bg-primary px-12 py-4 text-lg font-bold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 sm:px-16 sm:text-xl"
        >
          <Zap className="h-5 w-5" />
          VER CONTAS
          <Zap className="h-5 w-5" />
        </a>

        {/* Badges */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm text-foreground backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            +500 vendas
          </div>
          <div className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm text-foreground backdrop-blur-sm">
            <svg className="h-4 w-4 fill-yellow-500 text-yellow-500" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            4.9/5 avaliacoes
          </div>
          <div className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm text-foreground backdrop-blur-sm">
            <Zap className="h-4 w-4 text-primary" />
            Entrega imediata
          </div>
        </div>
      </div>
    </section>
  )
}
