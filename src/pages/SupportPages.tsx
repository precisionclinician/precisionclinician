import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { AppointmentForm } from '../components/AppointmentForm.tsx';
import {
  CRISIS_NOTICE_TEXT,
  getCityStateString,
  SITE_CONFIG,
} from '../data/siteConfig.ts';
import { HOME_FAQ_ITEMS, type AppRoute } from '../shared/seoRoutes.ts';

interface NavProps {
  onNavigate: (route: AppRoute) => void;
}

export function ContactPage({ onNavigate }: NavProps) {
  const cityState = getCityStateString();
  const navLink = (target: AppRoute) => ({
    href: target,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(target);
    },
  });

  return (
    <div className="pt-18">
      <section className="w-full border-b border-[#DCE5EC] bg-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-14 sm:px-8 lg:px-14 2xl:px-24">
          <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
            <a {...navLink('/')} className="hover:text-[#0D7A7A]">
              Home
            </a>{' '}
            <span aria-hidden="true">/</span>{' '}
            <span className="font-medium text-[#0B1F3A]">Book an Appointment</span>
          </nav>

          <h1 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
            Book an Appointment
          </h1>
          <p className="mt-4 max-w-[65ch] text-base sm:text-lg leading-relaxed text-[#334B63]">
            Share your contact details and preferred days below. Our scheduling team will follow up to confirm visit availability and share secure intake paperwork.
            {SITE_CONFIG.noReferralNeeded === true ? ' No referral needed to get started.' : ''}
          </p>
        </div>
      </section>

      <section className="w-full bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-lg border border-[#DCE5EC] bg-white p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  Clinic Contact Information
                </h2>

                <div className="space-y-3 text-sm text-[#334B63]">
                  <p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="inline-flex items-center gap-2.5 font-medium text-[#0D7A7A] underline underline-offset-4"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{SITE_CONFIG.email}</span>
                    </a>
                  </p>
                  {SITE_CONFIG.phone && (
                    <p>
                      <a
                        href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                        className="inline-flex items-center gap-2.5 font-medium text-[#0B1F3A] hover:text-[#0D7A7A]"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-[#0D7A7A]" aria-hidden="true" />
                        <span>{SITE_CONFIG.phone}</span>
                      </a>
                    </p>
                  )}
                  {SITE_CONFIG.address && (
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7A7A]" aria-hidden="true" />
                      <span>
                        {SITE_CONFIG.address}
                        {cityState ? `, ${cityState}` : ''}
                      </span>
                    </p>
                  )}
                  {SITE_CONFIG.officeHours && (
                    <p className="text-xs text-[#51687F]">Hours: {SITE_CONFIG.officeHours}</p>
                  )}
                  {SITE_CONFIG.licensedStates && SITE_CONFIG.licensedStates.length > 0 && (
                    <p className="text-xs text-[#51687F]">
                      Serving: {SITE_CONFIG.licensedStates.join(', ')}
                    </p>
                  )}
                </div>
              </div>

              {/* Config-gated map area */}
              <div className="rounded-lg border border-[#DCE5EC] bg-white p-6 space-y-2 text-sm text-[#334B63]">
                <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                  Visit Format &amp; Location
                </h2>
                {SITE_CONFIG.address && cityState ? (
                  <p>
                    In-person office located at {SITE_CONFIG.address}, {cityState}. Directions and parking notes are sent after booking.
                  </p>
                ) : (
                  <p>
                    Visit format options (online telepsychiatry or office availability) are confirmed directly with our scheduling desk when we follow up.
                  </p>
                )}
              </div>

              {/* Prominent 988 Crisis Notice */}
              <div className="rounded-lg border border-[#132F54] bg-[#0B1F3A] p-6 text-white space-y-2">
                <h2 className="font-display text-sm font-semibold text-[#7AD3D3]">
                  Emergency &amp; Crisis Support
                </h2>
                <p className="text-xs leading-relaxed text-[#E2EBF3]">{CRISIS_NOTICE_TEXT}</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function FaqPage({ onNavigate }: NavProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const navLink = (target: AppRoute) => ({
    href: target,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(target);
    },
  });

  return (
    <div className="pt-18">
      <section className="w-full border-b border-[#DCE5EC] bg-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
            <a {...navLink('/')} className="hover:text-[#0D7A7A]">
              Home
            </a>{' '}
            <span aria-hidden="true">/</span>{' '}
            <span className="font-medium text-[#0B1F3A]">FAQ</span>
          </nav>
          <h1 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-[65ch] text-base sm:text-lg leading-relaxed text-[#334B63]">
            Helpful answers about what happens at a first visit, telepsychiatry privacy, medication decisions, and payment options.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 divide-y divide-[#DCE5EC] rounded-lg border border-[#DCE5EC] bg-white">
              {HOME_FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="p-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-page-panel-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-[#0D7A7A]"
                    >
                      <span className="font-display text-lg font-semibold text-[#0B1F3A]">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#0D7A7A] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-page-panel-${idx}`}
                        className="mt-3 text-base leading-relaxed text-[#334B63]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-lg border border-[#DCE5EC] bg-white p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  Still Have Questions?
                </h2>
                <p className="text-sm leading-relaxed text-[#334B63]">
                  Reach out at {SITE_CONFIG.email} or request an appointment online. Please avoid sending personal health history by standard email.
                </p>
                <a
                  {...navLink('/contact')}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0D7A7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#095C5C]"
                >
                  Book an Appointment
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export function LegalPolicyPage({
  page,
  onNavigate,
}: {
  page: '/privacy-policy' | '/hipaa-notice' | '/terms' | '/accessibility';
  onNavigate: (route: AppRoute) => void;
}) {
  const navLink = (target: AppRoute) => ({
    href: target,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(target);
    },
  });

  const policyMap = {
    '/privacy-policy': {
      title: 'Website Privacy Policy',
      sections: [
        {
          heading: '1. Non-Medical Website Information',
          body: `When you use the appointment request form on ${SITE_CONFIG.domain}, we collect only basic contact details (name, email, phone number, state of residence, preferred contact times, and a general visit category). We do not sell, rent, or share visitor contact details for marketing.`,
        },
        {
          heading: '2. Do Not Submit Health Details Online',
          body: 'Public website forms and regular email are not designed for sensitive clinical records. Please never enter diagnoses, medications, or personal medical details into this website.',
        },
        {
          heading: '3. Privacy Inquiries',
          body: `For questions about information submitted through this website, email ${SITE_CONFIG.email}.`,
        },
      ],
    },
    '/hipaa-notice': {
      title: 'HIPAA Notice of Privacy Practices',
      sections: [
        {
          heading: '1. How Medical Information May Be Used and Disclosed',
          body: 'During active clinical care, protected health information (PHI) may be used for treatment, payment, and healthcare operations in accordance with federal HIPAA regulations (45 CFR Parts 160 and 164) and applicable state mental health privacy laws.',
        },
        {
          heading: '2. Your Rights as a Patient',
          body: 'Patients generally have the right to inspect and obtain copies of their clinical record, request corrections, request confidential communications, and receive an accounting of certain disclosures.',
        },
        {
          heading: '3. Psychotherapy Notes & Extra Protections',
          body: 'Separate psychotherapy notes and sensitive mental health records receive heightened legal protections and generally require explicit written authorization before disclosure outside treatment.',
        },
      ],
    },
    '/terms': {
      title: 'Terms of Use',
      sections: [
        {
          heading: '1. Educational Information Only',
          body: 'Articles and condition overviews on this website provide general educational information only and do not constitute medical advice, diagnosis, or a doctor-patient relationship.',
        },
        {
          heading: '2. Emergency Situations',
          body: CRISIS_NOTICE_TEXT,
        },
        {
          heading: '3. Forming a Clinical Relationship',
          body: 'Submitting an online appointment request does not establish a clinician-patient relationship. Care begins only after intake confirmation, eligibility verification, and an initial clinical evaluation.',
        },
      ],
    },
    '/accessibility': {
      title: 'Accessibility Statement',
      sections: [
        {
          heading: '1. Commitment to WCAG 2.2 AA',
          body: `${SITE_CONFIG.brandName} is committed to ensuring digital accessibility for people with disabilities. We aim to meet or exceed Web Content Accessibility Guidelines (WCAG) 2.2 Level AA standards across ${SITE_CONFIG.domain}.`,
        },
        {
          heading: '2. Accessibility Features Implemented',
          body: 'Our site supports keyboard navigation, skip-to-content links, semantic landmark regions, visible focus outlines, accessible form error labels, sufficient color contrast, and reduced-motion preferences.',
        },
        {
          heading: '3. Requesting Assistance',
          body: `If you experience any difficulty accessing information or scheduling an appointment on this website, please email ${SITE_CONFIG.email} so we can assist you promptly.`,
        },
      ],
    },
  }[page];

  return (
    <div className="pt-18">
      <section className="w-full border-b border-[#DCE5EC] bg-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
            <a {...navLink('/')} className="hover:text-[#0D7A7A]">
              Home
            </a>{' '}
            <span aria-hidden="true">/</span>{' '}
            <span className="font-medium text-[#0B1F3A]">{policyMap.title}</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
            {policyMap.title}
          </h1>
          {/* Visible TODO legal review banner as requested */}
          <p className="mt-3 max-w-3xl rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-4 py-3 text-xs leading-relaxed text-[#334B63]">
            <strong className="font-semibold text-[#0B1F3A]">TODO — Legal Review Required:</strong> This page contains template policy text and must be reviewed and customized by a qualified healthcare attorney before commercial launch.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <div className="max-w-[70ch] space-y-8 rounded-lg border border-[#DCE5EC] bg-white p-8">
            {policyMap.sections.map((sec) => (
              <article key={sec.heading}>
                <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  {sec.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#334B63]">{sec.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage({ onNavigate }: NavProps) {
  const navLink = (target: AppRoute) => ({
    href: target,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(target);
    },
  });

  return (
    <div className="pt-18">
      <section className="w-full bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-24 sm:px-8 lg:px-14 2xl:px-24">
          <div className="max-w-xl rounded-lg border border-[#DCE5EC] bg-white p-8 sm:p-10">
            <p className="font-mono text-sm font-semibold text-[#0D7A7A]">HTTP 404</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#0B1F3A]">
              Page Not Found
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#334B63]">
              We could not find the page you were looking for. You can return home, browse our psychiatric care services, or request an appointment below.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                {...navLink('/')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0D7A7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#095C5C]"
              >
                Return Home
              </a>
              <a
                {...navLink('/services')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#DCE5EC] px-5 py-2.5 text-sm font-medium text-[#0B1F3A] hover:bg-[#EEF3F7]"
              >
                Explore Services
              </a>
              <a
                {...navLink('/contact')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#DCE5EC] px-5 py-2.5 text-sm font-medium text-[#0B1F3A] hover:bg-[#EEF3F7]"
              >
                Book an Appointment
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
