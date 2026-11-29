import { ArrowRight } from 'lucide-react';
import { ResponsivePicture, STOCK_IMAGES } from '../components/ResponsivePicture.tsx';
import { CLINIC_CONDITIONS } from '../data/clinicConditionsData.ts';
import { CLINIC_SERVICES } from '../data/clinicServicesData.ts';
import { CRISIS_NOTICE_TEXT, SITE_CONFIG } from '../data/siteConfig.ts';
import type { AppRoute } from '../shared/seoRoutes.ts';

interface ServicesPagesProps {
  route:
    | '/services'
    | '/services/psychiatric-evaluation'
    | '/services/medication-management'
    | '/services/telepsychiatry'
    | '/services/adhd-evaluation';
  onNavigate: (route: AppRoute) => void;
}

export function ServicesPages({ route, onNavigate }: ServicesPagesProps) {
  const navLink = (target: AppRoute) => ({
    href: target,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(target);
    },
  });

  if (route === '/services') {
    return (
      <div className="pt-18">
        <section className="w-full border-b border-[#DCE5EC] bg-white">
          <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20 2xl:px-24">
            <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
              <a {...navLink('/')} className="hover:text-[#0D7A7A]">
                Home
              </a>{' '}
              <span aria-hidden="true">/</span>{' '}
              <span className="font-medium text-[#0B1F3A]">Services</span>
            </nav>
            <h1 className="mt-4 max-w-4xl font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
              Psychiatric Services Focused on Listening and Clarity
            </h1>
            <p className="mt-4 max-w-[65ch] text-base sm:text-lg leading-relaxed text-[#334B63]">
              We offer outpatient psychiatric evaluations, ongoing medication management, secure telepsychiatry appointments, and thoughtful adult ADHD evaluations.
            </p>
          </div>
        </section>

        {CLINIC_SERVICES.map((service, index) => {
          const imageOnRight = index % 2 === 0;
          const imgSpec = STOCK_IMAGES[service.imageKey];
          const bgClass = index % 2 === 0 ? 'bg-[#FAF8F5]' : 'bg-white';

          return (
            <section key={service.route} className={`w-full border-b border-[#DCE5EC] ${bgClass}`}>
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className={`flex items-center px-5 py-14 sm:px-8 lg:px-14 lg:py-20 2xl:px-24 ${
                    imageOnRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="max-w-[65ch]">
                    <p className="font-mono text-xs font-semibold text-[#0D7A7A] tabular-nums">
                      0{index + 1}
                    </p>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                      {service.headline}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#334B63]">
                      {service.intro}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <a
                        {...navLink(service.route)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132F54]"
                      >
                        <span>Learn more about {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        {...navLink('/contact')}
                        className="text-sm font-semibold text-[#0D7A7A] underline underline-offset-4 hover:text-[#095C5C]"
                      >
                        Book an appointment
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className={`relative min-h-[400px] lg:min-h-[520px] overflow-hidden bg-[#EEF3F7] ${
                    imageOnRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ResponsivePicture
                    spec={imgSpec}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="h-full w-full object-cover object-[center_20%]"
                  />
                </div>
              </div>
            </section>
          );
        })}
      </div>
    );
  }

  const service =
    CLINIC_SERVICES.find((item) => item.route === route) ?? CLINIC_SERVICES[0];
  const imgSpec = STOCK_IMAGES[service.imageKey];

  return (
    <div className="pt-18">
      {/* Split Hero */}
      <section className="w-full border-b border-[#DCE5EC] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center px-5 py-16 sm:px-8 lg:px-14 lg:py-24 2xl:px-24">
            <div className="max-w-[65ch]">
              <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
                <a {...navLink('/')} className="hover:text-[#0D7A7A]">
                  Home
                </a>{' '}
                <span aria-hidden="true">/</span>{' '}
                <a {...navLink('/services')} className="hover:text-[#0D7A7A]">
                  Services
                </a>{' '}
                <span aria-hidden="true">/</span>{' '}
                <span className="font-medium text-[#0B1F3A]">{service.shortTitle}</span>
              </nav>

              <h1 className="mt-5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
                {service.headline}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#334B63]">
                {service.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  {...navLink('/contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0D7A7A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#095C5C]"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  {...navLink('/insurance-and-fees')}
                  className="inline-flex min-h-[44px] items-center rounded-md border border-[#DCE5EC] px-5 py-3 text-sm font-medium text-[#0B1F3A] hover:bg-[#EEF3F7]"
                >
                  Insurance &amp; Fees
                </a>
              </div>

              {SITE_CONFIG.providerName && SITE_CONFIG.lastReviewedDate && (
                <p className="mt-6 text-xs text-[#51687F]">
                  Last reviewed by {SITE_CONFIG.providerName} · {SITE_CONFIG.lastReviewedDate}
                </p>
              )}
            </div>
          </div>

          <div className="relative min-h-[420px] lg:min-h-[560px] overflow-hidden bg-[#EEF3F7]">
            <ResponsivePicture
              spec={imgSpec}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="h-full w-full object-cover object-[center_20%]"
            />
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="w-full bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20 2xl:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-10 max-w-[70ch]">
              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  Who This Service May Help
                </h2>
                <ul className="mt-4 space-y-3 text-base leading-relaxed text-[#334B63]">
                  {service.whoItHelps.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D7A7A]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  Common Reasons People Reach Out
                </h2>
                <ul className="mt-4 space-y-3 text-base leading-relaxed text-[#334B63]">
                  {service.commonReasons.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D7A7A]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  How Psychiatric Care Approaches This
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#334B63]">
                  {service.careApproach.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </article>

              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  What Your First Visit Looks Like
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334B63]">
                  {service.firstVisitOverview}
                </p>
              </article>

              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  Common Questions
                </h2>
                <div className="mt-4 divide-y divide-[#DCE5EC] rounded-lg border border-[#DCE5EC] bg-white">
                  {service.faqs.map((faq) => (
                    <div key={faq.question} className="p-5">
                      <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#334B63]">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </article>

              <p className="border-t border-[#DCE5EC] pt-6 text-xs leading-relaxed text-[#51687F]">
                General Information Notice: The content on this page is for general educational purposes and is not a substitute for personal medical advice, diagnosis, or treatment.
              </p>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-lg border border-[#DCE5EC] bg-white p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  Ready to Schedule?
                </h2>
                <p className="text-sm leading-relaxed text-[#334B63]">
                  Submit a brief appointment request with your contact details and state. No medical history is required upfront.
                </p>
                <a
                  {...navLink('/contact')}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0D7A7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#095C5C]"
                >
                  Book an Appointment
                </a>
              </div>

              <div className="rounded-lg border border-[#DCE5EC] bg-white p-6 space-y-3">
                <h2 className="font-display text-sm font-semibold text-[#0B1F3A]">
                  Related Services &amp; Conditions
                </h2>
                <ul className="space-y-2 text-sm">
                  {service.relatedServices.map((rel) => {
                    const found = CLINIC_SERVICES.find((s) => s.route === rel);
                    return found ? (
                      <li key={rel}>
                        <a
                          {...navLink(rel)}
                          className="font-medium text-[#0D7A7A] underline underline-offset-4 hover:text-[#095C5C]"
                        >
                          {found.shortTitle}
                        </a>
                      </li>
                    ) : null;
                  })}
                  {service.relatedConditions.map((rel) => {
                    const found = CLINIC_CONDITIONS.find((c) => c.route === rel);
                    return found ? (
                      <li key={rel}>
                        <a
                          {...navLink(rel)}
                          className="font-medium text-[#0B1F3A] underline underline-offset-4 hover:text-[#0D7A7A]"
                        >
                          {found.name} Care
                        </a>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>

              <div className="rounded-lg border border-[#132F54] bg-[#0B1F3A] p-6 text-white space-y-2">
                <h2 className="font-display text-sm font-semibold text-[#7AD3D3]">
                  Urgent &amp; Crisis Help
                </h2>
                <p className="text-xs leading-relaxed text-[#E2EBF3]">{CRISIS_NOTICE_TEXT}</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
