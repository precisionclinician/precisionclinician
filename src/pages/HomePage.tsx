import { ArrowRight, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { ResponsivePicture, STOCK_IMAGES } from '../components/ResponsivePicture.tsx';
import { CLINIC_CONDITIONS } from '../data/clinicConditionsData.ts';
import {
  CARE_PRINCIPLES,
  CLINIC_SERVICES,
  FIRST_VISIT_TIMELINE,
} from '../data/clinicServicesData.ts';
import {
  CRISIS_NOTICE_TEXT,
  getCityStateString,
  getHeroTrustFacts,
  SITE_CONFIG,
} from '../data/siteConfig.ts';
import { HOME_FAQ_ITEMS, type AppRoute } from '../shared/seoRoutes.ts';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const trustFacts = getHeroTrustFacts();
  const cityState = getCityStateString();

  const navLink = (route: AppRoute) => ({
    href: route,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(route);
    },
  });

  const featuredServices = CLINIC_SERVICES.slice(0, 3);

  return (
    <div>
      {/* a. FULL-SCREEN HERO */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#061326] pt-18 text-white">
        <div className="absolute inset-0 z-0">
          <ResponsivePicture
            spec={STOCK_IMAGES.hero}
            sizes="100vw"
            priority
            className="h-full w-full object-cover object-[72%_20%] sm:object-[68%_22%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061326]/94 via-[#061326]/76 to-[#061326]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061326]/85 via-transparent to-[#061326]/35 lg:hidden"
          />
        </div>

        <div className="relative z-10 flex flex-1 items-center">
          <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[54rem] lg:max-w-[55%]"
            >
              <p className="text-sm font-medium tracking-wide text-[#7AD3D3]">
                {cityState
                  ? `Outpatient Psychiatric Care in ${cityState}`
                  : 'Outpatient Psychiatric Care for Adults and Families'}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,5rem)] font-bold leading-[1.06] tracking-tight text-white">
                Thoughtful psychiatric care, with time to listen.
              </h1>
              <p className="mt-6 max-w-[60ch] text-base sm:text-lg leading-relaxed text-[#E2EBF3]">
                Calm, thorough psychiatric evaluations and ongoing care built around shared decisions, plain answers, and genuine human attention.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  {...navLink('/contact')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0D7A7A] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#095C5C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                {SITE_CONFIG.phone ? (
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/35 bg-[#061326]/50 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Call us: {SITE_CONFIG.phone}
                  </a>
                ) : (
                  <a
                    {...navLink('/contact')}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/35 bg-[#061326]/50 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Contact us
                  </a>
                )}
              </div>

              {SITE_CONFIG.newPatientsAccepted === true && (
                <p className="mt-5 text-xs sm:text-sm text-[#CBD7E4]">
                  Currently welcoming new patients.
                  {SITE_CONFIG.noReferralNeeded === true ? ' No referral needed to schedule.' : ''}
                </p>
              )}
            </motion.div>
          </div>
        </div>

        {/* Bottom Config-Gated Trust Strip */}
        <div className="relative z-10 w-full border-t border-white/15 bg-[#061326]/82 backdrop-blur-sm">
          <div className="mx-auto grid w-full max-w-[1760px] grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-y-0 sm:gap-x-8 sm:px-8 lg:grid-cols-4 lg:px-14 2xl:px-24">
            {trustFacts.map((fact) => (
              <div key={fact.title} className="py-5">
                <p className="font-display text-base font-semibold text-white">{fact.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD7E4]">{fact.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* b. WELCOME / OUR APPROACH (Split Section) */}
      <section className="w-full bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[600px] overflow-hidden bg-[#EEF3F7]">
            <ResponsivePicture
              spec={STOCK_IMAGES.services}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="h-full w-full object-cover object-[center_20%]"
            />
          </div>

          <div className="flex items-center px-5 py-16 sm:px-8 lg:px-14 lg:py-24 2xl:px-24">
            <div className="max-w-[65ch]">
              <p className="text-sm font-medium text-[#0D7A7A]">Welcome to Precision Clinician</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                A Calm Place to Sort Through What You Are Carrying
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#334B63]">
                Reaching out for psychiatric support often comes after months of trying to manage alone, wondering why sleep feels broken or why worry keeps returning. You deserve a clinician who slows down, listens without judgment, and treats you as a whole person rather than a checklist of symptoms.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#334B63]">
                We look closely at emotional health alongside sleep, life stress, medical history, and therapy support. Every option is explained in plain language so you feel respected and confident in the path forward.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a
                  {...navLink('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D7A7A] underline decoration-[#0D7A7A]/40 underline-offset-4 hover:text-[#095C5C]"
                >
                  <span>Read about our approach</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  {...navLink('/services')}
                  className="text-sm font-medium text-[#0B1F3A] hover:text-[#0D7A7A]"
                >
                  Explore all services
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* c. SERVICES (Three Large Feature Rows with Big Images) */}
      <section className="w-full border-t border-[#DCE5EC] bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 pt-16 pb-8 sm:px-8 lg:px-14 2xl:px-24">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0D7A7A]">Core Clinical Services</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                How We Support Your Care
              </h2>
            </div>
            <a
              {...navLink('/services/adhd-evaluation')}
              className="text-sm font-semibold text-[#0D7A7A] underline underline-offset-4 hover:text-[#095C5C]"
            >
              Also offering Adult ADHD Evaluations
            </a>
          </div>
        </div>

        <div className="divide-y divide-[#DCE5EC] border-t border-[#DCE5EC]">
          {featuredServices.map((service, index) => {
            const imageOnRight = index % 2 === 0;
            const imgSpec = STOCK_IMAGES[service.imageKey];

            return (
              <div key={service.route} className="grid grid-cols-1 lg:grid-cols-2 bg-white">
                <div
                  className={`flex items-center px-5 py-14 sm:px-8 lg:px-14 lg:py-20 2xl:px-24 ${
                    imageOnRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="max-w-[60ch]">
                    <p className="font-mono text-xs font-semibold text-[#0D7A7A] tabular-nums">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                      {service.headline}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-[#334B63]">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6">
                      <a
                        {...navLink(service.route)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
                      >
                        <span>Learn more about {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
            );
          })}
        </div>
      </section>

      {/* d. CONDITIONS WE TREAT (9 Condition Cards) */}
      <section className="w-full border-t border-[#DCE5EC] bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24 2xl:px-24">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0D7A7A]">Conditions We Support</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Read Plain Guides on Common Concerns
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#334B63]">
                Explore general educational overviews on the challenges we evaluate and treat. These guides are for information only and do not replace a personal clinical visit.
              </p>
            </div>
            <a
              {...navLink('/conditions')}
              className="text-sm font-semibold text-[#0D7A7A] underline underline-offset-4 hover:text-[#095C5C] whitespace-nowrap shrink-0"
            >
              View all conditions
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLINIC_CONDITIONS.map((condition, idx) => (
              <a
                key={condition.route}
                {...navLink(condition.route)}
                className="group flex flex-col justify-between rounded-lg border border-[#DCE5EC] bg-white p-6 transition-colors hover:border-[#0D7A7A]"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#51687F] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1F3A] group-hover:text-[#0D7A7A]">
                    {condition.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334B63]">
                    {condition.shortCardDescription}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D7A7A]">
                  <span>Read about {condition.name} care</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* e. WHAT TO EXPECT AT YOUR FIRST VISIT (4-Step Timeline) */}
      <section className="w-full bg-[#061326] text-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24 2xl:px-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7AD3D3]">Getting Started</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              What to Expect at Your First Visit
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CBD7E4]">
              Four simple steps from reaching out to building a steady care plan together.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FIRST_VISIT_TIMELINE.map((item) => (
              <li
                key={item.step}
                className="rounded-lg border border-white/15 bg-[#0B1F3A] p-6"
              >
                <p className="font-mono text-xs font-semibold text-[#7AD3D3] tabular-nums">
                  Step {item.step}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD7E4]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* f. MEET YOUR PROVIDER (Config-Gated) OR APPROACH & PHILOSOPHY */}
      <section className="w-full bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center px-5 py-16 sm:px-8 lg:px-14 lg:py-24 2xl:px-24">
            <div className="max-w-[65ch]">
              {SITE_CONFIG.providerName ? (
                <>
                  <p className="text-sm font-medium text-[#0D7A7A]">Meet Your Clinician</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                    {SITE_CONFIG.providerName}
                  </h2>
                  {SITE_CONFIG.credentials && (
                    <p className="mt-2 text-sm font-semibold text-[#334B63]">
                      {SITE_CONFIG.credentials}
                      {SITE_CONFIG.boardCertification ? ` · ${SITE_CONFIG.boardCertification}` : ''}
                    </p>
                  )}
                  <p className="mt-5 text-base leading-relaxed text-[#334B63]">
                    Care is led directly by {SITE_CONFIG.providerName}, focusing on unhurried diagnostic conversations, clear medical explanations, and respectful follow-up tailored to your goals.
                  </p>
                  {SITE_CONFIG.licensedStates && SITE_CONFIG.licensedStates.length > 0 && (
                    <p className="mt-3 text-sm text-[#51687F]">
                      Licensed in {SITE_CONFIG.licensedStates.join(', ')}.
                    </p>
                  )}
                </>
              ) : (
                <>
                  <p className="text-sm font-medium text-[#0D7A7A]">Philosophy of Care</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                    Care Grounded in Careful Listening and Respect
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#334B63]">
                    Mental health treatment works best when you feel genuinely heard rather than hurried through a script. We believe psychiatric care should explain the reasoning behind every option, welcome your questions, and fit realistically into your daily routine.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#334B63]">
                    Whether you are seeking clarity on a difficult season or steady management for a long-standing condition, our goal is a calm clinical partnership built on transparency.
                  </p>
                </>
              )}

              <div className="mt-7">
                <a
                  {...navLink('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D7A7A] underline decoration-[#0D7A7A]/40 underline-offset-4 hover:text-[#095C5C]"
                >
                  <span>Learn more about our care philosophy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] lg:min-h-[560px] overflow-hidden bg-[#EEF3F7]">
            <ResponsivePicture
              spec={STOCK_IMAGES.about}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="h-full w-full object-cover object-[center_18%]"
            />
          </div>
        </div>
      </section>

      {/* g. WHY PATIENTS CHOOSE US (5 Non-Fabricated Principles) */}
      <section className="w-full border-t border-[#DCE5EC] bg-[#ECF6F6]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20 2xl:px-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0D7A7A]">Our Standards</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              What You Can Expect From Every Visit
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {CARE_PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                className="rounded-lg border border-[#C8DFE0] bg-white p-6"
              >
                <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334B63]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* h. INSURANCE & PAYMENT SUMMARY */}
      <section className="w-full border-t border-[#DCE5EC] bg-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#0D7A7A]">Insurance &amp; Self-Pay</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Clear Information About Coverage and Fees
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#334B63]">
                Understanding what an appointment costs should never be a guessing game. We explain how insurance coverage, out-of-network superbills, and self-pay Good Faith Estimates work before you schedule.
              </p>
              <div className="mt-6">
                <a
                  {...navLink('/insurance-and-fees')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132F54]"
                >
                  <span>Read Insurance &amp; Fees Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-lg border border-[#DCE5EC] bg-[#FAF8F5] p-7 space-y-4">
              {SITE_CONFIG.acceptedInsurances && SITE_CONFIG.acceptedInsurances.length > 0 ? (
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    In-Network Insurance Plans
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[#334B63]">
                    {SITE_CONFIG.acceptedInsurances.map((plan) => (
                      <li key={plan}>{plan}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    Checking Your Coverage
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334B63]">
                    We can help review your options before your first visit, and self-pay patients receive a written Good Faith Estimate detailing expected visit costs.
                  </p>
                </div>
              )}

              {SITE_CONFIG.selfPayFees && (
                <div className="border-t border-[#DCE5EC] pt-4 text-sm text-[#334B63]">
                  <p>
                    <strong className="text-[#0B1F3A]">Self-Pay Initial Evaluation:</strong>{' '}
                    {SITE_CONFIG.selfPayFees.firstVisit}
                  </p>
                  <p className="mt-1">
                    <strong className="text-[#0B1F3A]">Self-Pay Follow-Up:</strong>{' '}
                    {SITE_CONFIG.selfPayFees.followUp}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* i. TESTIMONIALS / REVIEWS (Omitted completely unless config provides real ones) */}
      {((SITE_CONFIG.testimonials && SITE_CONFIG.testimonials.length > 0) ||
        SITE_CONFIG.googleReviewsUrl) && (
        <section className="w-full border-t border-[#DCE5EC] bg-[#FAF8F5]">
          <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#0D7A7A]">Patient Reflections</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#0B1F3A]">
                  Shared Patient Experiences
                </h2>
              </div>
              {SITE_CONFIG.googleReviewsUrl && (
                <a
                  href={SITE_CONFIG.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#0D7A7A] underline underline-offset-4"
                >
                  Read verified Google reviews
                </a>
              )}
            </div>

            {SITE_CONFIG.testimonials && SITE_CONFIG.testimonials.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {SITE_CONFIG.testimonials.map((t) => (
                  <blockquote
                    key={t.authorInitials + t.context}
                    className="rounded-lg border border-[#DCE5EC] bg-white p-6 text-sm text-[#334B63]"
                  >
                    <p className="leading-relaxed">"{t.quote}"</p>
                    <footer className="mt-4 font-semibold text-[#0B1F3A]">
                      {t.authorInitials} · {t.context}
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* j. FAQ SECTION */}
      <section className="w-full border-t border-[#DCE5EC] bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24 2xl:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#0D7A7A]">Common Questions</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#334B63]">
                Plain answers to questions patients often ask before scheduling a first appointment.
              </p>
              <div className="mt-6">
                <a
                  {...navLink('/faq')}
                  className="text-sm font-semibold text-[#0D7A7A] underline underline-offset-4 hover:text-[#095C5C]"
                >
                  View full FAQ page
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DCE5EC] rounded-lg border border-[#DCE5EC] bg-white">
              {HOME_FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="p-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`home-faq-${idx}`}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-[#0D7A7A]"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#0B1F3A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#0D7A7A] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p
                        id={`home-faq-${idx}`}
                        className="mt-3 text-sm sm:text-base leading-relaxed text-[#334B63]"
                      >
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* k. FULL-WIDTH CTA BAND WITH BACKGROUND PHOTO */}
      <section className="relative flex min-h-[440px] w-full items-center overflow-hidden bg-[#061326] text-white">
        <div className="absolute inset-0 z-0">
          <ResponsivePicture
            spec={STOCK_IMAGES.cta}
            sizes="100vw"
            className="h-full w-full object-cover object-[center_22%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#061326]/82" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1760px] px-5 py-20 sm:px-8 lg:px-14 2xl:px-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7AD3D3]">Ready When You Are</p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Take the first step
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#E2EBF3]">
              Request an appointment online in just a couple of minutes. No medical history is required on the initial form.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                {...navLink('/contact')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0D7A7A] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#095C5C]"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {SITE_CONFIG.phone && (
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/35 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15"
                >
                  Call {SITE_CONFIG.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* l. LOCATION / CONTACT BLOCK (Config-Gated) */}
      <section className="w-full border-t border-[#DCE5EC] bg-white">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Clinic Contact &amp; Hours
              </h2>
              <div className="space-y-3 text-sm text-[#334B63]">
                <p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 font-medium text-[#0D7A7A] underline underline-offset-4"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </p>
                {SITE_CONFIG.phone && (
                  <p>
                    <a
                      href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                      className="inline-flex items-center gap-2 font-medium text-[#0B1F3A]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#0D7A7A]" aria-hidden="true" />
                      <span>{SITE_CONFIG.phone}</span>
                    </a>
                  </p>
                )}
                {SITE_CONFIG.address && (
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7A7A]" aria-hidden="true" />
                    <span>
                      {SITE_CONFIG.address}
                      {cityState ? `, ${cityState}` : ''}
                    </span>
                  </p>
                )}
                {SITE_CONFIG.officeHours && (
                  <p>
                    <strong className="text-[#0B1F3A]">Office Hours:</strong>{' '}
                    {SITE_CONFIG.officeHours}
                  </p>
                )}
                {SITE_CONFIG.licensedStates && SITE_CONFIG.licensedStates.length > 0 && (
                  <p>
                    <strong className="text-[#0B1F3A]">Service Area:</strong>{' '}
                    {SITE_CONFIG.licensedStates.join(', ')}
                  </p>
                )}
              </div>

              <div className="rounded-md border border-[#DCE5EC] bg-[#FAF8F5] p-4 text-xs leading-relaxed text-[#334B63]">
                <strong className="text-[#0B1F3A]">Crisis Support:</strong> {CRISIS_NOTICE_TEXT}
              </div>
            </div>

            <div className="lg:col-span-7 flex min-h-[260px] items-center justify-center rounded-lg border border-[#DCE5EC] bg-[#FAF8F5] p-8">
              {SITE_CONFIG.address && cityState ? (
                <div className="text-center max-w-md space-y-2">
                  <MapPin className="mx-auto h-7 w-7 text-[#0D7A7A]" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-[#0B1F3A]">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="text-sm text-[#334B63]">
                    {SITE_CONFIG.address}, {cityState}
                  </p>
                  <a
                    {...navLink('/contact')}
                    className="mt-2 inline-block text-sm font-semibold text-[#0D7A7A] underline underline-offset-4"
                  >
                    Request directions &amp; appointment details
                  </a>
                </div>
              ) : (
                <div className="text-center max-w-md space-y-2">
                  <p className="font-display text-base font-semibold text-[#0B1F3A]">
                    Appointments &amp; Care Access
                  </p>
                  <p className="text-sm leading-relaxed text-[#334B63]">
                    Contact our scheduling desk at {SITE_CONFIG.email} or use our online request form to check visit format and appointment availability.
                  </p>
                  <a
                    {...navLink('/contact')}
                    className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0D7A7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#095C5C]"
                  >
                    Book an Appointment
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
