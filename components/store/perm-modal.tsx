"use client"

import { useState } from "react"
import { X, Gem, Gift, Package } from "lucide-react"
import type { Product } from "@/lib/products"

interface PermModalProps {
  product: Product
  isOpen: boolean
  onClose: () => void
}

type DeliveryOption = "conta-nova" | "presentear" | "inventario"

export function PermModal({ product, isOpen, onClose }: PermModalProps) {
  const [selectedOption, setSelectedOption] = useState<DeliveryOption | null>(null)

  if (!isOpen) return null

  const options = [
    {
      id: "conta-nova" as DeliveryOption,
      icon: <Gem className="h-5 w-5 text-accent" />,
      title: "Conta nova com skin permanente",
      description: "Receba uma conta pronta com a skin PERM já no inventário",
    },
    {
      id: "presentear" as DeliveryOption,
      icon: <Gift className="h-5 w-5 text-accent" />,
      title: "Presentear alguém",
      description: "Envie a skin permanente para qualquer nick do Roblox",
    },
    {
      id: "inventario" as DeliveryOption,
      icon: <Package className="h-5 w-5 text-accent" />,
      title: "Receber direto no meu inventário",
      description: "Skin permanente enviada direto para o seu nick",
    },
  ]

  const handleContinue = () => {
    if (!selectedOption) return
    // Redireciona para pagina de checkout com os parametros do produto
    const deliveryLabel = options.find((o) => o.id === selectedOption)?.title || selectedOption
    const checkoutUrl = `/checkout?product=${encodeURIComponent(product.name)}&price=${product.price}&image=${encodeURIComponent(product.image)}&delivery=${encodeURIComponent(deliveryLabel)}`
    window.location.href = checkoutUrl
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-xl bg-[#2a1515] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <div className="flex items-center gap-2">
            <Gem className="h-5 w-5 text-accent" />
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              SELECIONE O MODELO
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-[#3a1a1a] hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <h2 className="mb-1 text-lg font-semibold text-foreground">Como deseja receber?</h2>
          <p className="mb-4 text-sm text-muted-foreground">{product.name}</p>

          <div className="space-y-3">
            {options.map((option) => (
              <label
                key={option.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-all ${
                  selectedOption === option.id
                    ? "border-accent bg-accent/10"
                    : "border-border hover:border-accent/50"
                }`}
              >
                <div className="mt-0.5 shrink-0 rounded-full bg-[#1a0e0e] p-2">
                  {option.icon}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{option.title}</p>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                </div>
                <input
                  type="radio"
                  name="delivery-option"
                  value={option.id}
                  checked={selectedOption === option.id}
                  onChange={() => setSelectedOption(option.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-accent"
                />
              </label>
            ))}
          </div>

          <button
            onClick={handleContinue}
            disabled={!selectedOption}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg py-3 font-semibold transition-colors ${
              selectedOption
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "cursor-not-allowed bg-[#3a1a1a] text-muted-foreground"
            }`}
          >
            Continuar para pagamento
            <span className="ml-1">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
