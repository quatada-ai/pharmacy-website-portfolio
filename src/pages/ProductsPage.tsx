import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SearchX, PackageOpen, SlidersHorizontal } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { CATEGORIES, PRODUCTS, type Product } from '@/data/products';

interface FilterState {
  search: string;
  category: string;
}

function filterProducts(products: Product[], { search, category }: FilterState): Product[] {
  const query = search.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = category === 'All Products' || product.category === category;
    const matchesSearch =
      query.length === 0 ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');

  const category = searchParams.get('category') ?? 'All Products';

  useEffect(() => {
    document.title = 'Products — MediNest Pharmacy';
  }, []);

  const setCategory = (next: string) => {
    if (next === 'All Products') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  const results = useMemo(() => filterProducts(PRODUCTS, { search, category }), [search, category]);

  return (
    <div className="container-page py-14 md:py-20">
      <header className="max-w-2xl animate-fade-up">
        <p className="eyebrow">Browse</p>
        <h1 className="section-heading mt-5">Our Shelves</h1>
        <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
          Browse everyday essentials across five categories. Prices are sample figures for this
          demo — nothing is for sale here.
        </p>
      </header>

      {/* Search + category filters */}
      <div className="sticky top-20 z-20 -mx-5 mt-10 bg-cream-100/95 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative w-full max-w-md shrink-0">
            <label htmlFor="product-search" className="sr-only">
              Search products by name
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products…"
              className="w-full rounded-full border border-forest-900/10 bg-white py-3 pl-11 pr-4 text-sm text-charcoal shadow-soft outline-none transition-all duration-200 placeholder:text-charcoal-muted/70 hover:border-forest-900/20 focus:border-forest-500 focus:ring-2 focus:ring-forest-200"
            />
          </div>

          <div
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
            role="group"
            aria-label="Filter products by category"
          >
            {CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700 ${
                    active
                      ? 'border-forest-700 bg-forest-700 text-cream-50 shadow-soft'
                      : 'border-forest-900/10 bg-white text-charcoal-soft hover:-translate-y-0.5 hover:border-forest-700/30 hover:text-forest-800 hover:shadow-soft'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 ? (
        <>
          <p
            className="mt-8 flex items-center gap-2 text-sm text-charcoal-muted"
            role="status"
            aria-live="polite"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Showing {results.length} {results.length === 1 ? 'product' : 'products'}
            {category !== 'All Products' ? ` in ${category}` : ''}
            {search.trim() ? ` matching “${search.trim()}”` : ''}
          </p>
          <div
            key={`${category}-${search}`}
            className="mt-6 grid animate-fade-in grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="mt-12 flex animate-fade-in flex-col items-center rounded-5xl border border-dashed border-forest-900/15 bg-sage-50 px-6 py-20 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-soft">
            {search.trim() ? (
              <SearchX className="h-9 w-9 text-forest-400" aria-hidden="true" />
            ) : (
              <PackageOpen className="h-9 w-9 text-forest-400" aria-hidden="true" />
            )}
          </span>
          <h2 className="mt-6 font-display text-2xl font-medium tracking-display text-forest-900">
            Nothing on this shelf yet
          </h2>
          <p className="mt-3 max-w-sm leading-relaxed text-charcoal-soft">
            {search.trim()
              ? `We couldn’t find anything matching “${search.trim()}”. Try a shorter word, or browse a different category.`
              : 'This category is empty right now. Try another one from the filters above.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('All Products');
            }}
            className="btn-secondary mt-8"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
