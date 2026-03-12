"use client"

import { Search, User, ShoppingCart } from "lucide-react"
import { useState } from "react"

export function StoreHeader() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo text */}
        <div className="flex items-center gap-1.5">
          <span className="text-lg font-bold text-foreground sm:text-xl">
            Star <span className="text-primary">Fruits</span>
          </span>
          {/* Verified badge */}
          <svg className="h-5 w-5 text-[#14b8a6]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
        </div>

        {/* Search bar */}
        <div className="hidden flex-1 items-center justify-center px-8 md:flex">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Pesquisar produtos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border bg-[#2a1515] py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#14b8a6] focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 rounded-lg bg-[#14b8a6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0d9488]">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Criar Conta</span>
          </button>
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Carrinho</span>
          </button>
        </div>
      </div>
    </header>
  )
}
