import { useEffect, useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, BadgeCheck, RotateCcw } from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address, like name@example.com.';
  }
  if (!values.message.trim()) errors.message = 'Please enter a message.';
  return errors;
}

const inputClasses = (hasError: boolean) =>
  `w-full rounded-2xl border bg-cream-50/60 px-4 py-3.5 text-sm text-charcoal outline-none transition-all duration-200 placeholder:text-charcoal-muted/70 focus:bg-white focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-forest-900/10 hover:border-forest-900/20 focus:border-forest-500 focus:ring-forest-200'
  }`;

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    label: 'Visit us',
    value: '12 Sample Street, Demo Neighbourhood (fictional address)',
  },
  {
    icon: Phone,
    label: 'Call us',
    value: '+91 00000 00000 (placeholder number)',
  },
  {
    icon: Mail,
    label: 'Email us',
    value: 'hello@example.com (placeholder inbox)',
  },
  {
    icon: Clock,
    label: 'Opening hours',
    value: 'Mon–Sat, 9:00 AM – 8:00 PM (sample timings)',
  },
];

export default function ContactPage() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact — MediNest Pharmacy';
  }, []);

  const setField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstError = (Object.keys(nextErrors) as Array<keyof FormValues>)[0];
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
    } else {
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setValues({ name: '', email: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="container-page py-14 md:py-20">
      <header className="max-w-2xl animate-fade-up">
        <p className="eyebrow">Contact</p>
        <h1 className="section-heading mt-5">Say hello</h1>
        <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
          Questions about a product, or just want to say hi? We would love to hear from you. All
          details below are clearly marked fictional placeholders.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-14">
        {/* Contact details + map placeholder */}
        <div className="animate-fade-up space-y-6 lg:col-span-2" style={{ animationDelay: '80ms' }}>
          <div className="space-y-6 rounded-5xl bg-sage-100 p-8">
            {CONTACT_ITEMS.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-forest-700 shadow-soft">
                  <item.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-forest-900">{item.label}</h2>
                  <p className="mt-0.5 text-sm leading-relaxed text-charcoal-soft">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="flex h-56 flex-col items-center justify-center gap-3 rounded-5xl border border-dashed border-forest-900/20 bg-white text-center transition-colors duration-300"
            role="img"
            aria-label="Map placeholder — no real location is shown"
          >
            <MapPin className="h-8 w-8 text-forest-400" aria-hidden="true" />
            <p className="text-sm font-medium text-forest-800">Map placeholder</p>
            <p className="max-w-56 text-xs leading-relaxed text-charcoal-muted">
              A real map would sit here. No real address is shown for this fictional store.
            </p>
          </div>
        </div>

        {/* Contact form */}
        <div className="animate-fade-up lg:col-span-3" style={{ animationDelay: '160ms' }}>
          {submitted ? (
            <div
              className="flex h-full animate-fade-in flex-col items-center justify-center rounded-5xl border border-forest-900/[0.06] bg-white p-10 text-center shadow-card sm:p-14"
              role="status"
              aria-live="polite"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                <BadgeCheck className="h-8 w-8" aria-hidden="true" />
              </span>
              <h2 className="mt-7 font-display text-2xl font-semibold tracking-display text-forest-900">
                Demo confirmation — thank you, {values.name.trim()}!
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-charcoal-soft">
                This is a portfolio demo, so your message was <strong>not</strong> actually sent or
                stored anywhere. On a real website, this is where a confirmation email would arrive.
              </p>
              <button type="button" onClick={resetForm} className="btn-secondary mt-9">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Write another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-heading"
              className="rounded-5xl border border-forest-900/[0.06] bg-white p-8 shadow-card sm:p-10"
            >
              <h2
                id="contact-form-heading"
                className="font-display text-2xl font-semibold tracking-display text-forest-900"
              >
                Send us a message
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                Demo form — nothing is sent or saved. Required fields are marked with an asterisk.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-forest-900"
                  >
                    Name <span aria-hidden="true" className="text-forest-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`mt-2 ${inputClasses(Boolean(errors.name))}`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-2 text-sm text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-forest-900"
                  >
                    Email <span aria-hidden="true" className="text-forest-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`mt-2 ${inputClasses(Boolean(errors.email))}`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-2 text-sm text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-forest-900"
                  >
                    Message <span aria-hidden="true" className="text-forest-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={values.message}
                    onChange={(e) => setField('message', e.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="How can we help?"
                    className={`mt-2 resize-y ${inputClasses(Boolean(errors.message))}`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-2 text-sm text-red-600"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto sm:!px-10">
                  Send message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
