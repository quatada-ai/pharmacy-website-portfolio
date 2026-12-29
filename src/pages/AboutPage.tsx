import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Leaf, HeartHandshake, ArrowRight } from 'lucide-react';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Trust before everything',
    text: 'Every product on our shelves is one we would happily hand to our own family. Clear labels, honest prices, no pressure.',
  },
  {
    icon: Leaf,
    title: 'A calmer kind of shop',
    text: 'We keep a short, useful range instead of endless aisles. Fewer choices, chosen well, so you can get on with your day.',
  },
  {
    icon: HeartHandshake,
    title: 'People, not transactions',
    text: 'We are the kind of place where the staff learn your name, ask how you are, and never rush a question.',
  },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About — MediNest Pharmacy';
  }, []);

  return (
    <div className="container-page py-14 md:py-20">
      <header className="max-w-2xl animate-fade-up">
        <p className="eyebrow">About us</p>
        <h1 className="section-heading mt-5 leading-[1.1]">
          The corner shop your street deserves
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-charcoal-soft">
          MediNest Pharmacy is a fictional small business created for a portfolio project — but the
          values behind it are very real.
        </p>
      </header>

      <div className="mt-12 animate-fade-up overflow-hidden rounded-5xl shadow-lift" style={{ animationDelay: '100ms' }}>
        <img
          src="https://images.pexels.com/photos/14797857/pexels-photo-14797857.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="A smiling pharmacist standing behind the counter of a tidy pharmacy"
          className="aspect-[16/8] w-full object-cover"
        />
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-charcoal-soft">
          <h2 className="font-display text-2xl font-semibold tracking-display text-forest-900">
            Our story
          </h2>
          <p>
            MediNest started — in this story, at least — as a single shopfront on a quiet street,
            run by a pharmacist who thought healthcare shopping had become too impersonal. Long
            aisles, confusing labels, checkout queues: none of it helps someone who just needs a
            thermometer and a bandage.
          </p>
          <p>
            So we built the opposite. Warm light instead of harsh fluorescents. Shelves organised by
            how people actually think: personal care, wellness, first aid, baby care, and the
            everyday healthcare essentials. Staff who walk you to the product instead of pointing.
          </p>
          <p>
            We are proud to be a demonstration of what a small, thoughtful pharmacy website can
            look like — built with care, like the shops it celebrates.
          </p>
        </div>

        <div className="space-y-5">
          <h2 className="font-display text-2xl font-semibold tracking-display text-forest-900">
            What we stand for
          </h2>
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="flex gap-4 rounded-4xl border border-forest-900/[0.06] bg-white p-6 shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-card"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">
                <value.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-medium text-forest-900">{value.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-muted">{value.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-20 overflow-hidden rounded-5xl bg-forest-800 px-6 py-16 text-center sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-forest-700/60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sage-300/20 blur-3xl"
        />
        <div className="relative">
          <h2 className="font-display text-3xl font-semibold tracking-display text-cream-50 sm:text-4xl">
            Come wander the shelves
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-cream-100/80">
            Browse our sample range of everyday health essentials — no sign-up, no checkout, just a
            friendly look around.
          </p>
          <Link to="/products" className="btn-light mt-8">
            Explore Products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
