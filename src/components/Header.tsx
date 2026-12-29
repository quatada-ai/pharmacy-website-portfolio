import { useEffect, useState } from 'react';
import { Menu, X, Cross, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 border-b border-forest-900/[0.08] bg-cream-50/85 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between py-4">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700"
          aria-label="MediNest Pharmacy — home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-700 text-cream-50 shadow-soft transition-transform duration-300 hover:rotate-6">
            <Cross className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-[22px] font-semibold leading-none tracking-display text-forest-900">
            MediNest
            <span className="mt-1 block font-body text-[10px] font-semibold uppercase tracking-[0.28em] text-charcoal-muted">
              Pharmacy
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              aria-current={isActive(link.path) ? 'page' : undefined}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700 ${
                isActive(link.path)
                  ? 'text-forest-900'
                  : 'text-charcoal-soft hover:text-forest-800'
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-0.5 h-0.5 rounded-full bg-forest-600 transition-all duration-300 ${
                  isActive(link.path) ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </Link>
          ))}
          <Link to="/products" className="btn-primary ml-4 !px-6 !py-2.5">
            Explore Products
          </Link>
        </nav>

        <button
          type="button"
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sage-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span
            aria-hidden="true"
            className={`absolute h-5 w-5 transition-all duration-300 ${
              open ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'
            }`}
          >
            <Menu className="h-5 w-5" />
          </span>
          <span
            aria-hidden="true"
            className={`absolute h-5 w-5 transition-all duration-300 ${
              open ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'
            }`}
          >
            <X className="h-5 w-5" />
          </span>
        </button>
      </div>

      {/* Mobile navigation panel */}
      <div
        id="mobile-nav"
        className={`fixed inset-x-0 top-20 bottom-0 z-30 overflow-y-auto md:hidden ${
          open ? 'pointer-events-auto' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!open}
      >
        <div
          className={`h-full bg-cream-50/98 backdrop-blur-md transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <nav aria-label="Main navigation" className="container-page flex h-full flex-col px-5 pb-8 pt-6">
            <ul className="space-y-1.5">
              {NAV_LINKS.map((link, index) => (
                <li
                  key={link.path}
                  className={`transition-all duration-500 ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  }`}
                  style={{ transitionDelay: open ? `${80 + index * 60}ms` : '0ms' }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(link.path) ? 'page' : undefined}
                    tabIndex={open ? 0 : -1}
                    className={`flex items-center justify-between rounded-2xl px-4 py-4 font-display text-2xl font-medium transition-colors ${
                      isActive(link.path)
                        ? 'bg-forest-100 text-forest-900'
                        : 'text-charcoal-soft hover:bg-sage-100 hover:text-forest-800'
                    }`}
                  >
                    {link.label}
                    <ArrowRight
                      className={`h-5 w-5 text-forest-600 transition-opacity ${
                        isActive(link.path) ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <div
              className={`mt-auto pt-8 transition-all duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
              style={{ transitionDelay: open ? '340ms' : '0ms' }}
            >
              <p className="mb-4 px-1 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-muted">
                Open daily 9 AM – 8 PM
              </p>
              <Link
                to="/products"
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="btn-primary w-full"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
