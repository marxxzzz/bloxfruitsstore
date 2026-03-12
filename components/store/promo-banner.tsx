"use client"

import { AlertTriangle, Tag, X } from "lucide-react"
import { useState } from "react"

export function PromoBanner() {
  const [showWarning, setShowWarning] = useState(true)

  return (
    <div className="relative z-50">
      {/* Warning banner */}
      {showWarning && (
        <div className="flex items-center justify-center gap-2 bg-[#1c1c1c] px-4 py-2 text-center text-xs text-foreground sm:text-sm">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-yellow-500" />
          <span>
            Este e o <strong className="underline">UNICO site oficial</strong> da Star Fruits no Brasil!
          </span>
          <button className="ml-2 shrink-0 rounded bg-[#333] px-2.5 py-0.5 text-[10px] text-muted-foreground transition-colors hover:bg-[#444]">
            Saiba mais
          </button>
          <button
            onClick={() => setShowWarning(false)}
            className="absolute right-3 text-muted-foreground hover:text-foreground"
            aria-label="Fechar"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
      {/* Coupon banner */}
      <div className="flex items-center justify-center gap-2 bg-primary px-4 py-2 text-center text-xs font-medium text-primary-foreground sm:text-sm">
        <Tag className="h-3.5 w-3.5" />
        <span>
          Use o cupom <strong className="font-bold">STAR2026</strong> para descontos exclusivos
        </span>
      </div>
    </div>
  )
}
