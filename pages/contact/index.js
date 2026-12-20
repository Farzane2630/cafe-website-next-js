import { Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/Components/layout/PageHeader";
import ContactForm from "@/Components/forms/ContactForm";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_INFO } from "@/data/catalog";

export default function ContactPage() {
  const { dict } = useLanguage();
  const c = dict.pages.contact;
  const f = dict.footer;

  return (
    <>
      <SeoHead title={c.title} description={c.subtitle} />
      <PageHeader
        title={c.title}
        breadcrumb={c.breadcrumb}
        subtitle={c.subtitle}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-border-subtle pb-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-accent">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-medium">{c.address}</span>
            </div>
            <p className="mt-2 text-sm text-ink">{f.address}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-accent">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-medium">{c.phone}</span>
            </div>
            <p className="mt-2 text-sm text-ink tabular-nums" dir="ltr">
              <span className="block text-start">{f.phone}</span>
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-accent">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-medium">{c.email}</span>
            </div>
            <p className="mt-2 text-sm text-ink">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="underline decoration-border-strong underline-offset-4 hover:text-accent"
              >
                {SITE_INFO.email}
              </a>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface lg:col-span-5">
            <iframe
              title="Roast & Ritual location map in Cobble Hill, Brooklyn"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.676175382199!2d-73.9970829!3d40.6869613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a44b3388321%3A0x1a9504d46c56f89f!2sCobble%20Hill%2C%20Brooklyn%2C%20NY!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              className="h-[360px] w-full border-0 lg:h-full"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
