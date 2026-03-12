"use client"

import { Star, CheckCircle } from "lucide-react"
import { testimonials } from "@/lib/products"
import { useEffect, useRef, useState } from "react"

export function Testimonials() {
  const [count, setCount] = useState(0)
  const target = 50000
  const scrollRef = useRef<HTMLDivElement>(null)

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

  // Auto scroll testimonials
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    let pos = 0
    const timer = setInterval(() => {
      pos += 1
      if (pos >= el.scrollWidth / 2) pos = 0
      el.scrollLeft = pos
    }, 30)
    return () => clearInterval(timer)
  }, [])

  const doubledTestimonials = [...testimonials, ...testimonials]

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        {/* Counter section */}
        <div className="mb-10 text-center">
          <p className="text-base text-muted-foreground">Mais de</p>
          <p className="text-5xl font-black tabular-nums text-primary sm:text-6xl md:text-7xl">
            +{count.toLocaleString("pt-BR")}
          </p>
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
            AVALIACOES!
          </p>
        </div>

        {/* Testimonials heading */}
        <h2 className="mb-2 text-center text-xl font-bold text-foreground sm:text-2xl">
          O que nossos clientes dizem
        </h2>
        <p className="mb-8 text-center text-sm text-muted-foreground">
          Veja o feedback de quem ja comprou com a gente.
        </p>

        {/* Scrolling testimonials */}
        <div ref={scrollRef} className="flex gap-4 overflow-hidden">
          {doubledTestimonials.map((t, i) => (
            <div
              key={i}
              className="w-[260px] flex-shrink-0 rounded-lg border border-border bg-[#2a1515] p-4"
            >
              <p className="mb-3 text-sm text-foreground">{`"${t.quote}"`}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-foreground">{t.name}</p>
                  <div className="flex items-center gap-1 text-xs text-green-500">
                    <CheckCircle className="h-3 w-3" />
                    <span>Cliente verificado</span>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
