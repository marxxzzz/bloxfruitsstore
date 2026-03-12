import type { Product } from "@/lib/products"
import { ProductCard } from "./product-card"

interface ProductSectionProps {
  id?: string
  title: string
  subtitle?: string
  products: Product[]
  columns?: 3 | 5
}

export function ProductSection({ id, title, subtitle, products, columns = 5 }: ProductSectionProps) {
  return (
    <section id={id} className="py-10">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section title - red badge like original */}
        <div className="mb-6 inline-block rounded-md bg-primary px-4 py-2">
          <h2 className="text-sm font-bold uppercase tracking-wide text-primary-foreground">{title}</h2>
        </div>

        {subtitle && (
          <p className="mb-6 -mt-2 text-sm text-muted-foreground">{subtitle}</p>
        )}

        <div
          className={`grid gap-4 ${
            columns === 5
              ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
