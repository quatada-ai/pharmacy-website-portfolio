import { formatPriceINR, type Product } from '@/data/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-4xl border border-forest-900/[0.06] bg-white shadow-soft transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative aspect-[5/4] overflow-hidden bg-sage-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-900/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-700 shadow-soft backdrop-blur-sm">
          {product.category}
        </span>
        {product.popular && (
          <span className="absolute right-4 top-4 rounded-full bg-forest-700 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream-50 shadow-soft">
            Popular
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-medium leading-snug tracking-display text-forest-900">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-muted">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-forest-900/[0.07] pt-4">
          <span className="font-display text-xl font-semibold text-forest-800">
            {formatPriceINR(product.price)}
          </span>
          <span className="rounded-full bg-sage-100 px-3 py-1.5 text-xs font-medium text-forest-700 transition-colors duration-300 group-hover:bg-forest-100">
            In store
          </span>
        </div>
      </div>
    </article>
  );
}
