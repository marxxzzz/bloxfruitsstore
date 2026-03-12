"use client"

import { Sparkles, ShoppingCart } from "lucide-react"

export function SpinnerSection() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-4">
      <div className="flex items-center justify-between rounded-xl border border-border bg-[#2a1515] px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
            <ShoppingCart className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-lg font-bold text-foreground">
              Premium <span className="text-primary">Spinner</span>
            </p>
            <p className="text-sm text-muted-foreground">Gire a roleta e ganhe frutas incriveis!</p>
          </div>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-border">
          <Sparkles className="h-4 w-4" />
          Girar
        </button>
      </div>
    </div>
  )
}
