# Project memory

## Product intent & audience

- MediNest Pharmacy: premium, minimalist fictional pharmacy website — a portfolio demonstration (not a real pharmacy; no real claims, transactions, or medical advice).
- Audience: prospective employers/clients evaluating a beginner developer's portfolio; site should read as a polished small-business website.
- Pages: Home, Products, About, Contact; header/footer nav on all pages; all navigation and buttons functional.

## Brand personality & voice

- Premium, calm, trustworthy modern healthcare; approachable small-business tone.
- Honest demo framing: contact form shows explicit "not actually sent/stored" confirmation; contact details clearly marked fictional placeholders.

## Visual design & UX direction

- Palette: warm off-white background, deep forest green accents, subtle sage green surfaces, charcoal text — kept consistent site-wide. Forest-on-cream and white-on-forest contrast verified WCAG AA.
- Elegant serif headings with tighter tracking; "eyebrow" label pattern above section headings; generous section spacing; rounded cards with layered subtle shadows.
- Hero: art-directed two-tone headline with italic accent, soft green glow washes, image with offset frame accent, gentle fade-up entrance animation; kept uncrowded.
- Product cards: larger radius, layered shadows, "Popular" badge on featured items, divider above price row, lift-and-image-zoom hover.
- Micro-interactions throughout: buttons lift on hover, footer links nudge, category cards reveal arrow chip, grid fade-in on filter change.
- Mobile: full-screen hamburger panel with large serif staggered links, animated hamburger/close icon, body scroll lock, header-height-dependent panel offset (h-20/top-20).
- Products page: sticky filter bar; filter buttons scroll horizontally on small screens.
- Contact form: soft field backgrounds turning white on focus, roomier inputs, polished confirmation card; dashed map placeholder retained.
- Real Pexels photography for products/lifestyle imagery; sage background behind each image so layout holds if CDN fails.
- Avoid: generic hospital template look, excessive gradients, neon colors, clutter, crowding the hero.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind CSS; Lucide React icons; `@/` path alias.
- Static local sample data for products (14 items across Personal Care, Wellness, First Aid, Baby Care, Healthcare Essentials) with INR prices — no database.
- Products page: search by name/description, category filter buttons plus "All Products" reset, empty state with "Clear filters"; home category cards deep-link to filtered Products view.
- Contact form validates required fields and email format client-side only; failed submit moves focus to first invalid field (`aria-describedby`/`role="alert"` error wiring).
- Accessibility: "Skip to main content" link added; all images have alt text (decorative empty); `aria-current` on nav; visible focus states; per-page document titles including Home reset.
- Mobile menu closes on link tap even when already on the target page, and on Escape; scroll-to-top on route change; catch-all route redirects unknown paths home.
- Pre-publication audit completed: all 17 Pexels URLs verified HTTP 200; typecheck, production build, and lint pass clean; one dead utility class removed.
- Removed unused Supabase client package (template shipped it; site intentionally uses local data).
- User directive: refine visuals only, preserve functionality, no new features/paid services/databases/external integrations, no breaking routes — honored.
- Explicitly excluded: login, payment, checkout, prescription ordering, medical advice, treatment/cure claims.

## Open questions & assumptions

- Assumed react-router for routing and Pexels as the image source; no backend or persistence planned.
- Product count/descriptions are arbitrary sample data; may need expansion or variation later.
- Map remains a placeholder unless a real (fictional-safe) map embed is requested.
- Responsive behaviour verified by reading breakpoint classes, not real-browser screenshots; visual QA in actual browsers still worthwhile.
- Header height and mobile panel offset are coupled; update both if header grows.
- No favicon beyond inline SVG; no sitemap/analytics — acceptable for a portfolio, worth adding for a real business.