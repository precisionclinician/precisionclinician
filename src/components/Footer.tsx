import { Mail, Phone } from 'lucide-react';
import { CRISIS_NOTICE_TEXT, getCityStateString, SITE_CONFIG } from '../data/siteConfig.ts';
import type { AppRoute } from '../shared/seoRoutes.ts';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const cityState = getCityStateString();

  const linkProps = (route: AppRoute) => ({
    href: route,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(route);
    },
  });

  return (
    <footer className="w-full border-t border-[#132F54] bg-[#061326] text-white">
      {/* Persistent 988 Crisis Notice Banner in Footer */}
      <div className="w-full border-b border-white/15 bg-[#0B1F3A]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-4 sm:px-8 lg:px-14 2xl:px-24">
          <p className="text-xs sm:text-sm leading-relaxed text-[#E2EBF3]">
            <strong className="font-semibold text-[#7AD3D3]">Emergency &amp; Crisis Notice:</strong>{' '}
            {CRISIS_NOTICE_TEXT}
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-block rounded-lg bg-[#FAF8F5] p-3">
              <img
                src={SITE_CONFIG.logoPath}
                alt="Precision Clinician Psychiatry logo"
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="h-24 w-24 object-contain"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#CBD7E4]">
              Thoughtful outpatient psychiatric evaluations, ongoing medication management, and private telepsychiatry care for adults and families.
            </p>
            {SITE_CONFIG.licensedStates && SITE_CONFIG.licensedStates.length > 0 && (
              <p className="text-xs text-[#9BB2C9]">
                Serving patients in {SITE_CONFIG.licensedStates.join(', ')}.
              </p>
            )}
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Psychiatric Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CBD7E4]">
              <li>
                <a {...linkProps('/services')} className="hover:text-[#7AD3D3] transition-colors">
                  All Care Services
                </a>
              </li>
              <li>
                <a
                  {...linkProps('/services/psychiatric-evaluation')}
                  className="hover:text-[#7AD3D3] transition-colors"
                >
                  Psychiatric Evaluation
                </a>
              </li>
              <li>
                <a
                  {...linkProps('/services/medication-management')}
                  className="hover:text-[#7AD3D3] transition-colors"
                >
                  Medication Management
                </a>
              </li>
              <li>
                <a
                  {...linkProps('/services/telepsychiatry')}
                  className="hover:text-[#7AD3D3] transition-colors"
                >
                  Telepsychiatry Visits
                </a>
              </li>
              <li>
                <a
                  {...linkProps('/services/adhd-evaluation')}
                  className="hover:text-[#7AD3D3] transition-colors"
                >
                  Adult ADHD Evaluation
                </a>
              </li>
            </ul>
          </div>

          {/* Conditions & Clinic Info */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Clinic Information
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CBD7E4]">
              <li>
                <a {...linkProps('/conditions')} className="hover:text-[#7AD3D3] transition-colors">
                  Conditions We Treat
                </a>
              </li>
              <li>
                <a {...linkProps('/about')} className="hover:text-[#7AD3D3] transition-colors">
                  Our Approach
                </a>
              </li>
              <li>
                <a
                  {...linkProps('/insurance-and-fees')}
                  className="hover:text-[#7AD3D3] transition-colors"
                >
                  Insurance &amp; Fees
                </a>
              </li>
              <li>
                <a {...linkProps('/faq')} className="hover:text-[#7AD3D3] transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a {...linkProps('/contact')} className="hover:text-[#7AD3D3] transition-colors">
                  Book an Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Contact &amp; Hours
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CBD7E4]">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 font-medium text-[#7AD3D3] underline underline-offset-4 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              {SITE_CONFIG.phone && (
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-2 font-medium text-[#7AD3D3] hover:text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                </li>
              )}
              {SITE_CONFIG.address && (
                <li>
                  {SITE_CONFIG.address}
                  {cityState ? `, ${cityState}` : ''}
                </li>
              )}
              {SITE_CONFIG.officeHours && <li>Hours: {SITE_CONFIG.officeHours}</li>}
              {SITE_CONFIG.ageGroups && <li>Patients: {SITE_CONFIG.ageGroups}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-[#9BB2C9] md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a {...linkProps('/privacy-policy')} className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a {...linkProps('/hipaa-notice')} className="hover:text-white transition-colors">
              HIPAA Notice
            </a>
            <a {...linkProps('/terms')} className="hover:text-white transition-colors">
              Terms of Use
            </a>
            <a {...linkProps('/accessibility')} className="hover:text-white transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
