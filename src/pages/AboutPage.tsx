import { ArrowRight } from 'lucide-react';
import { ResponsivePicture, STOCK_IMAGES } from '../components/ResponsivePicture.tsx';
import { CARE_PRINCIPLES, FIRST_VISIT_TIMELINE } from '../data/clinicServicesData.ts';
import { SITE_CONFIG } from '../data/siteConfig.ts';
import type { AppRoute } from '../shared/seoRoutes.ts';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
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
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center px-5 py-16 sm:px-8 lg:px-14 lg:py-24 2xl:px-24">
            <div className="max-w-[65ch]">
              <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
                <a {...navLink('/')} className="hover:text-[#0D7A7A]">
                  Home
                </a>{' '}
                <span aria-hidden="true">/</span>{' '}
                <span className="font-medium text-[#0B1F3A]">About</span>
              </nav>

              <p className="mt-5 text-sm font-medium text-[#0D7A7A]">
                Our Providers &amp; Approach
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
                Unhurried Psychiatric Care Built Around Real Conversations
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#334B63]">
                Precision Clinician Psychiatry was created for patients who want clear answers, thoughtful listening, and a calm clinical partnership rather than rushed medication check-ins.
              </p>
              <div className="mt-8">
                <a
                  {...navLink('/contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0D7A7A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#095C5C]"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] lg:min-h-[580px] overflow-hidden bg-[#EEF3F7]">
            <ResponsivePicture
              spec={STOCK_IMAGES.about}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="h-full w-full object-cover object-[center_18%]"
            />
          </div>
        </div>
      </section>

      {/* Provider Details (Config-Gated) or Philosophy Section */}
      <section className="w-full border-b border-[#DCE5EC] bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20 2xl:px-24">
          {SITE_CONFIG.providerName ? (
            <div className="max-w-[70ch] space-y-4 rounded-lg border border-[#DCE5EC] bg-white p-8">
              <p className="text-sm font-medium text-[#0D7A7A]">Lead Clinician</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                {SITE_CONFIG.providerName}
              </h2>
              {SITE_CONFIG.credentials && (
                <p className="text-sm font-semibold text-[#334B63]">
                  {SITE_CONFIG.credentials}
                  {SITE_CONFIG.boardCertification ? ` · ${SITE_CONFIG.boardCertification}` : ''}
                </p>
              )}
              {SITE_CONFIG.npi && (
                <p className="text-xs text-[#51687F]">NPI: {SITE_CONFIG.npi}</p>
              )}
              {SITE_CONFIG.licensedStates && SITE_CONFIG.licensedStates.length > 0 && (
                <p className="text-sm text-[#334B63]">
                  Active licensure in: {SITE_CONFIG.licensedStates.join(', ')}.
                </p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Our Approach &amp; Philosophy of Care
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-[#334B63] max-w-[68ch]">
                <p>
                  Too many people leave psychiatric visits feeling unheard or unsure why a diagnosis was suggested. We structure appointments around plain conversation: listening to your full story, checking how physical health and sleep shape mental well-being, and walking through options clearly.
                </p>
                <p>
                  We never promise instant cures or guarantee specific outcomes. Instead, we offer steady clinical judgment, honest conversations about risks and benefits, and close coordination with your therapist or primary care doctor when you ask us to connect.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Standards Grid */}
      <section className="w-full border-b border-[#DCE5EC] bg-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Five Commitments Guiding Every Appointment
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {CARE_PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-[#DCE5EC] bg-[#FAF8F5] p-6"
              >
                <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334B63]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First Visit Timeline */}
      <section className="w-full bg-[#061326] text-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Starting Care Step by Step
          </h2>
          <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FIRST_VISIT_TIMELINE.map((step) => (
              <li key={step.step} className="rounded-lg border border-white/15 bg-[#0B1F3A] p-6">
                <p className="font-mono text-xs font-semibold text-[#7AD3D3] tabular-nums">
                  Step {step.step}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD7E4]">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
