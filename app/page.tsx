import { PromoBanner } from "@/components/store/promo-banner"
import { StoreHeader } from "@/components/store/header"
import { HeroSection } from "@/components/store/hero-section"
import { SpinnerSection } from "@/components/store/spinner-section"
import { Testimonials } from "@/components/store/testimonials"
import { ReferralSection } from "@/components/store/referral-section"
import { ProductSection } from "@/components/store/product-section"
import { LiveNotification } from "@/components/store/live-notification"
import { WhatsAppButton } from "@/components/store/whatsapp-button"
import {
  frutasFisicas,
  contasPerm,
  contasGodhuman,
  contasMitica,
  contasV4,
  contasForge,
  brainrotsVip,
  brainrots10m,
  gamepass,
  sanguineArt,
  contasAleatorias,
} from "@/lib/products"
import { ProductCard } from "@/components/store/product-card"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <PromoBanner />
      <StoreHeader />
      <HeroSection />
      <SpinnerSection />
      <Testimonials />
      <ReferralSection />

      {/* Contas PERM - 3 columns like original, com Godhuman+3Miticas e Conta Aleatoria no final */}
      <section id="contas-perm" className="py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 inline-block rounded-md bg-primary px-4 py-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-primary-foreground">CONTAS PERM</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contasPerm.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {/* Godhuman + 3 Miticas no final do grid */}
            <ProductCard product={contasGodhuman[2]} />
            {/* Conta Aleatoria no final */}
            <ProductCard product={contasAleatorias[0]} />
          </div>
        </div>
      </section>

      {/* Contas com Godhuman - 1 e 2 miticas */}
      <ProductSection title="Contas com Godhuman" products={contasGodhuman.slice(0, 2)} columns={3} />

      {/* Contas com Mitica Aleatoria */}
      <ProductSection title="CONTAS COM MITICA ALEATORIA" products={contasMitica} columns={5} />

      {/* Contas Sanguine Art */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 inline-block rounded-md bg-primary px-4 py-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-primary-foreground">CONTAS SANGUINE ART</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ProductCard product={sanguineArt} />
          </div>
        </div>
      </section>

      {/* Contas com V4 */}
      <ProductSection title="CONTAS COM V4" products={contasV4} columns={5} />

      {/* Brainrots VIPs */}
      <ProductSection title="BRAINROTS VIPS" products={brainrotsVip} columns={5} />

      {/* Brainrot acima de 10M/s */}
      <ProductSection title="BRAINROT ACIMA DE 10M/S" products={brainrots10m} columns={3} />

      {/* Frutas Fisicas Boas - depois dos brainrots igual no original */}
      <ProductSection title="FRUTAS FISICAS BOAS !" products={frutasFisicas} columns={5} />

      {/* Contas The Forge */}
      <ProductSection title="THE FORGE (ENTREGA AUTOMATICA)" products={contasForge} columns={5} />

      {/* Gamepass */}
      <ProductSection title="GAMEPASS [BLOX FRUITS]" products={gamepass} columns={5} />

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-lg font-bold text-foreground">
            Star <span className="text-primary">Fruits</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            A melhor loja de Blox Fruits do Brasil. Entrega rapida e segura.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            2026 Star Fruits. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Floating elements */}
      <LiveNotification />
      <WhatsAppButton />
    </main>
  )
}
