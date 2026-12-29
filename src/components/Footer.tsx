import { Link } from 'react-router-dom';
import { Cross, MapPin, Phone, Mail } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-forest-900 text-cream-100">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream-50/10 text-cream-50">
              <Cross className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-semibold tracking-display text-cream-50">
              MediNest Pharmacy
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-100/70">
            A friendly neighbourhood pharmacy for everyday personal care, wellness and baby
            essentials. This is a fictional demo website for a portfolio.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="md:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-300">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="inline-block rounded transition-all duration-200 hover:translate-x-1 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-300">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-cream-100/80">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" />
              <span>
                12 Sample Street, Demo Neighbourhood
                <br />
                <span className="text-cream-100/60">(fictional address — for illustration only)</span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" />
              <span>+91 00000 00000 (placeholder)</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" />
              <span>hello@example.com (placeholder)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-50/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-cream-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MediNest Pharmacy. A fictional portfolio demo.</p>
          <p>Product images from Pexels. No real products are sold.</p>
        </div>
      </div>
    </footer>
  );
}
