import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Leaf, HeartHandshake, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS, type Category } from '@/data/products';

const CATEGORY_META: Record<Category, { blurb: string; image: string }> = {
  'Personal Care': {
    blurb: 'Skin, hair and daily hygiene favourites.',
    image:
      'https://images.pexels.com/photos/4841273/pexels-photo-4841273.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  Wellness: {
    blurb: 'Everyday supplements and self-care staples.',
    image:
      'https://images.pexels.com/photos/13779107/pexels-photo-13779107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  'First Aid': {
    blurb: 'Be ready for life’s small scrapes.',
    image:
      'https://images.pexels.com/photos/6608038/pexels-photo-6608038.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  'Baby Care': {
    blurb: 'Gentle essentials for the little ones.',
    image:
      'https://images.pexels.com/photos/17596985/pexels-photo-17596985.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  'Healthcare Essentials': {
    blurb: 'Monitors and home health helpers.',
    image:
      'https://images.pexels.com/photos/19601385/pexels-photo-19601385.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Trusted shelf, honest labels',
    text: 'We only keep products we would hand to our own families.',
  },
  {
    icon: Leaf,
    title: 'Simple, considered picks',
    text: 'A short, useful range — not aisles of confusion.',
  },
  {
    icon: HeartHandshake,
    title: 'Neighbourly service',
    text: 'A friendly hello, a bit of guidance, and no rush.',
  },
];

export default function HomePage() {
  const popular = PRODUCTS.filter((p) => p.popular).slice(0, 4);

  useEffect(() => {
    document.title = 'MediNest Pharmacy — Your Everyday Health, Made Simpler';
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-sage-200/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-52 top-64 h-96 w-96 rounded-full bg-forest-100/60 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
          <div className="animate-fade-up lg:col-span-6">
            <p className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Your neighbourhood pharmacy
            </p>
            <h1 className="mt-7 font-display text-[2.75rem] font-semibold leading-[1.08] tracking-display text-forest-900 sm:text-6xl lg:text-[4.25rem]">
              Your Everyday Health,
              <span className="block italic text-forest-600">Made Simpler.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal-soft">
              From daily vitamins to baby essentials, MediNest keeps the things you reach for
              every week — all in one calm, friendly place.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/products" className="btn-primary">
                Explore Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn-secondary">
                About Us
              </Link>
            </div>
            <p className="mt-8 text-sm text-charcoal-muted">
              Open daily · 9 AM to 8 PM · No sign-up needed to browse
            </p>
          </div>

          <div className="animate-fade-up relative lg:col-span-6" style={{ animationDelay: '120ms' }}>
            <div
              aria-hidden="true"
              className="absolute -right-6 -top-6 hidden h-28 w-28 rounded-5xl border-2 border-sage-300 sm:block"
            />
            <div className="relative overflow-hidden rounded-5xl shadow-lift">
              <img
                src="https://images.pexels.com/photos/8657301/pexels-photo-8657301.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="A pharmacist in a white coat selecting a product from tidy pharmacy shelves"
                className="aspect-[4/3.4] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-900/25 via-transparent to-transparent"
              />
            </div>
            <div className="absolute -bottom-7 left-4 flex items-center gap-3.5 rounded-3xl bg-white p-4 pr-6 shadow-lift sm:left-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-forest-900">Fictional demo</p>
                <p className="text-xs text-charcoal-muted">A portfolio showcase, not a real store</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="container-page mt-24 md:mt-32" aria-labelledby="categories-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Browse</p>
            <h2 id="categories-heading" className="section-heading mt-4">
              Featured Categories
            </h2>
            <p className="mt-3 max-w-md text-charcoal-soft">
              Browse the shelves our neighbours visit most.
            </p>
          </div>
          <Link to="/products" className="view-all-link hidden sm:inline-flex">
            View all products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {(Object.keys(CATEGORY_META) as Category[]).map((category, index) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className={`group relative overflow-hidden rounded-4xl shadow-soft transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700 ${
                index < 2 ? 'sm:col-span-1 lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <img
                src={CATEGORY_META[category].image}
                alt=""
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                  index < 2 ? 'aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[16/9]'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/25 to-transparent transition-opacity duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl font-medium tracking-display text-white">
                  {category}
                </h3>
                <p className="mt-1 text-sm text-cream-100/85 transition-transform duration-500 group-hover:-translate-y-0.5">
                  {CATEGORY_META[category].blurb}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/15 text-cream-50 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular products */}
      <section className="container-page mt-24 md:mt-32" aria-labelledby="popular-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Most loved</p>
            <h2 id="popular-heading" className="section-heading mt-4">
              Popular Products
            </h2>
            <p className="mt-3 max-w-md text-charcoal-soft">
              The picks that leave our shelves fastest.
            </p>
          </div>
          <Link to="/products" className="view-all-link hidden sm:inline-flex">
            View all products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="container-page mt-24 md:mt-32" aria-labelledby="about-heading">
        <div className="overflow-hidden rounded-5xl bg-sage-100">
          <div className="grid items-center gap-0 lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <p className="eyebrow !bg-white/80">Our story</p>
              <h2 id="about-heading" className="section-heading mt-5">
                A small pharmacy with a big heart
              </h2>
              <p className="mt-5 leading-relaxed text-charcoal-soft">
                MediNest began as a corner shop with one simple idea: looking after your health
                shouldn’t feel like a chore. Today we still keep things personal — shelves that are
                easy to browse, prices that are easy to read, and people who actually remember your
                name.
              </p>
              <ul className="mt-8 space-y-5">
                {VALUES.map((value) => (
                  <li key={value.title} className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-forest-700 shadow-soft">
                      <value.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-forest-900">{value.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-charcoal-muted">
                        {value.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-secondary mt-9">
                Read our story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="h-full">
              <img
                src="https://images.pexels.com/photos/8657366/pexels-photo-8657366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="A pharmacist helping an older customer choose a product"
                loading="lazy"
                className="h-full min-h-72 w-full object-cover lg:min-h-[32rem] lg:rounded-l-5xl"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
