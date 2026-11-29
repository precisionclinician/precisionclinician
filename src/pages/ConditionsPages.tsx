import { ArrowRight } from 'lucide-react';
import { CLINIC_CONDITIONS } from '../data/clinicConditionsData.ts';
import { CLINIC_SERVICES } from '../data/clinicServicesData.ts';
import { CRISIS_NOTICE_TEXT, SITE_CONFIG } from '../data/siteConfig.ts';
import type { AppRoute } from '../shared/seoRoutes.ts';

interface ConditionsPagesProps {
  route:
    | '/conditions'
    | '/conditions/anxiety'
    | '/conditions/depression'
    | '/conditions/adhd'
    | '/conditions/bipolar-disorder'
    | '/conditions/ptsd-and-trauma'
    | '/conditions/ocd'
    | '/conditions/insomnia'
    | '/conditions/panic-attacks'
    | '/conditions/stress-and-burnout';
  onNavigate: (route: AppRoute) => void;
}

export function ConditionsPages({ route, onNavigate }: ConditionsPagesProps) {
  const navLink = (target: AppRoute) => ({
    href: target,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(target);
    },
  });

  if (route === '/conditions') {
    return (
      <div className="pt-18">
        <section className="w-full border-b border-[#DCE5EC] bg-white">
          <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20 2xl:px-24">
            <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
              <a {...navLink('/')} className="hover:text-[#0D7A7A]">
                Home
              </a>{' '}
              <span aria-hidden="true">/</span>{' '}
              <span className="font-medium text-[#0B1F3A]">Conditions</span>
            </nav>
            <h1 className="mt-4 max-w-4xl font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
              Mental Health Conditions We Evaluate &amp; Support
            </h1>
            <p className="mt-4 max-w-[65ch] text-base sm:text-lg leading-relaxed text-[#334B63]">
              Read plain-language overviews of common mental health concerns. These pages explain what symptoms can feel like in general terms and how outpatient psychiatric care approaches them.
            </p>
          </div>
        </section>

        <section className="w-full bg-[#FAF8F5]">
          <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CLINIC_CONDITIONS.map((condition, idx) => (
                <a
                  key={condition.route}
                  {...navLink(condition.route)}
                  className="group flex flex-col justify-between rounded-lg border border-[#DCE5EC] bg-white p-7 transition-colors hover:border-[#0D7A7A]"
                >
                  <div>
                    <p className="font-mono text-xs text-[#51687F] tabular-nums">0{idx + 1}</p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A] group-hover:text-[#0D7A7A]">
                      {condition.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#334B63]">
                      {condition.shortCardDescription}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D7A7A]">
                    <span>Read guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-10 text-xs leading-relaxed text-[#51687F]">
              Educational Information Disclaimer: Condition pages share general health education and do not diagnose or replace an in-person or telehealth clinical evaluation.
            </p>
          </div>
        </section>
      </div>
    );
  }

  const condition =
    CLINIC_CONDITIONS.find((item) => item.route === route) ?? CLINIC_CONDITIONS[0];

  return (
    <div className="pt-18">
      <section className="w-full border-b border-[#DCE5EC] bg-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20 2xl:px-24">
          <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
            <a {...navLink('/')} className="hover:text-[#0D7A7A]">
              Home
            </a>{' '}
            <span aria-hidden="true">/</span>{' '}
            <a {...navLink('/conditions')} className="hover:text-[#0D7A7A]">
              Conditions
            </a>{' '}
            <span aria-hidden="true">/</span>{' '}
            <span className="font-medium text-[#0B1F3A]">{condition.name}</span>
          </nav>

          <h1 className="mt-4 max-w-4xl font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
            {condition.headline}
          </h1>
          <p className="mt-5 max-w-[68ch] text-base sm:text-lg leading-relaxed text-[#334B63]">
            {condition.intro}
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
              {...navLink('/services/psychiatric-evaluation')}
              className="inline-flex min-h-[44px] items-center rounded-md border border-[#DCE5EC] px-5 py-3 text-sm font-medium text-[#0B1F3A] hover:bg-[#EEF3F7]"
            >
              About Psychiatric Evaluations
            </a>
          </div>

          {SITE_CONFIG.providerName && SITE_CONFIG.lastReviewedDate && (
            <p className="mt-6 text-xs text-[#51687F]">
              Last reviewed by {SITE_CONFIG.providerName} · {SITE_CONFIG.lastReviewedDate}
            </p>
          )}
        </div>
      </section>

      <section className="w-full bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20 2xl:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-10 max-w-[70ch]">
              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  Who This Care May Help
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334B63]">
                  {condition.whoItHelps}
                </p>
              </article>

              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  Common Signs People Notice
                </h2>
                <p className="mt-2 text-sm text-[#51687F]">
                  These general examples are educational only and cannot confirm a diagnosis.
                </p>
                <ul className="mt-4 space-y-3 text-base leading-relaxed text-[#334B63]">
                  {condition.commonSigns.map((sign) => (
                    <li key={sign} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D7A7A]"
                      />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  How Psychiatric Care Approaches {condition.name}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#334B63]">
                  {condition.howCareApproachesIt.map((step) => (
                    <p key={step}>{step}</p>
                  ))}
                </div>
              </article>

              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  What the First Visit Looks Like
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334B63]">
                  {condition.firstVisitOverview}
                </p>
              </article>

              <article>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  Frequently Asked Questions About {condition.name} Care
                </h2>
                <div className="mt-4 divide-y divide-[#DCE5EC] rounded-lg border border-[#DCE5EC] bg-white">
                  {condition.faqs.map((faq) => (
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
                General Information Notice: This material is educational and is not a substitute for medical advice, diagnosis, or individualized psychiatric care.
              </p>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-lg border border-[#DCE5EC] bg-white p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  Schedule an Evaluation
                </h2>
                <p className="text-sm leading-relaxed text-[#334B63]">
                  Take the next step by requesting a confidential initial visit.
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
                  Related Care Pages
                </h2>
                <ul className="space-y-2 text-sm">
                  {condition.relatedServices.map((rel) => {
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
                  {condition.relatedConditions.map((rel) => {
                    const found = CLINIC_CONDITIONS.find((c) => c.route === rel);
                    return found ? (
                      <li key={rel}>
                        <a
                          {...navLink(rel)}
                          className="font-medium text-[#0B1F3A] underline underline-offset-4 hover:text-[#0D7A7A]"
                        >
                          {found.name} Support
                        </a>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>

              <div className="rounded-lg border border-[#132F54] bg-[#0B1F3A] p-6 text-white space-y-2">
                <h2 className="font-display text-sm font-semibold text-[#7AD3D3]">
                  Crisis Support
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
