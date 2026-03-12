import { ShoppingCart, Sparkles, ChevronRight } from "lucide-react"

export function ReferralSection() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-[#2a1515] px-4 py-2 text-sm text-foreground">
          <ShoppingCart className="h-4 w-4" />
          PROGRAMA DE INDICACAO
          <Sparkles className="h-4 w-4" />
        </div>

        <h2 className="mb-2 text-3xl font-black text-primary sm:text-4xl">
          INDIQUE AMIGOS
        </h2>
        <p className="mb-4 text-2xl font-black text-foreground sm:text-3xl">
          E GANHE PREMIOS EPICOS!
        </p>

        <p className="mx-auto mb-2 max-w-xl text-sm text-muted-foreground">
          Crie sua conta, faca sua primeira compra e desbloqueie o programa de indicacao!
        </p>
        <p className="mb-8 text-sm text-muted-foreground">
          <span className="font-bold text-primary">Seus amigos ganham 20% de desconto</span> e voce ganha recompensas incriveis!
        </p>

        {/* Reward icons */}
        <div className="mb-8 flex items-center justify-center gap-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex h-16 w-16 items-center justify-center rounded-lg border border-border bg-[#2a1515] text-2xl"
            >
              <ShoppingCart className="h-6 w-6 text-muted-foreground" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-base font-bold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30">
          <ShoppingCart className="h-5 w-5" />
          CRIAR CONTA E PARTICIPAR
          <ChevronRight className="h-5 w-5" />
        </button>

        <p className="mt-4 text-xs text-muted-foreground">
          * Programa liberado apos sua primeira compra
        </p>
      </div>
    </section>
  )
}
