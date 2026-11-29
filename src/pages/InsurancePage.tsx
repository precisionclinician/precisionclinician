import { ArrowRight } from 'lucide-react';
import { CRISIS_NOTICE_TEXT, SITE_CONFIG } from '../data/siteConfig.ts';
import type { AppRoute } from '../shared/seoRoutes.ts';

interface InsurancePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function InsurancePage({ onNavigate }: InsurancePageProps) {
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
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20 2xl:px-24">
          <nav aria-label="Breadcrumb" className="text-xs text-[#51687F]">
            <a {...navLink('/')} className="hover:text-[#0D7A7A]">
              Home
            </a>{' '}
            <span aria-hidden="true">/</span>{' '}
            <span className="font-medium text-[#0B1F3A]">Insurance &amp; Fees</span>
          </nav>

          <h1 className="mt-4 max-w-4xl font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1F3A]">
            Insurance Coverage, Self-Pay Options &amp; Fee Transparency
          </h1>
          <p className="mt-4 max-w-[65ch] text-base sm:text-lg leading-relaxed text-[#334B63]">
            Understanding how appointments are paid for should be straightforward before you book. Below is how insurance coverage, out-of-network superbills, and self-pay Good Faith Estimates work.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[1760px] px-5 py-16 sm:px-8 lg:px-14 2xl:px-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-10 max-w-[70ch]">
              {/* Config-Gated Accepted Plans */}
              {SITE_CONFIG.acceptedInsurances && SITE_CONFIG.acceptedInsurances.length > 0 ? (
                <article className="rounded-lg border border-[#DCE5EC] bg-white p-7">
                  <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                    In-Network Insurance Plans
                  </h2>
                  <p className="mt-2 text-sm text-[#334B63]">
                    Because individual employer plans vary even within the same insurance company, please confirm your specific benefits before your first appointment.
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm font-medium text-[#0B1F3A]">
                    {SITE_CONFIG.acceptedInsurances.map((plan) => (
                      <li key={plan}>{plan}</li>
                    ))}
                  </ul>
                </article>
              ) : (
                <article className="rounded-lg border border-[#DCE5EC] bg-white p-7">
                  <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                    Insurance &amp; Out-of-Network Options
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#334B63]">
                    When requesting an appointment, select whether you prefer to use insurance or self-pay. Our scheduling desk will confirm current plan participation and out-of-network superbill options for your state before finalizing your first visit.
                  </p>
                </article>
              )}

              {/* Config-Gated Self-Pay Fees */}
              <article className="rounded-lg border border-[#DCE5EC] bg-white p-7">
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  Self-Pay Visits
                </h2>
                {SITE_CONFIG.selfPayFees ? (
                  <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
                    <div className="rounded-md border border-[#DCE5EC] bg-[#FAF8F5] p-4">
                      <dt className="text-xs text-[#51687F]">Initial Psychiatric Evaluation</dt>
                      <dd className="mt-1 font-display text-xl font-bold text-[#0B1F3A]">
                        {SITE_CONFIG.selfPayFees.firstVisit}
                      </dd>
                    </div>
                    <div className="rounded-md border border-[#DCE5EC] bg-[#FAF8F5] p-4">
                      <dt className="text-xs text-[#51687F]">Follow-Up Appointment</dt>
                      <dd className="mt-1 font-display text-xl font-bold text-[#0B1F3A]">
                        {SITE_CONFIG.selfPayFees.followUp}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-3 text-base leading-relaxed text-[#334B63]">
                    Patients who prefer not to use insurance—or whose plan is out of network—may choose self-pay. Exact visit fees are shared clearly in writing prior to scheduling your initial appointment.
                  </p>
                )}
              </article>

              {/* How to Verify Benefits */}
              <article className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  How to Verify Your Mental Health Benefits
                </h2>
                <p className="text-base leading-relaxed text-[#334B63]">
                  Calling the Member Services phone number on the back of your insurance card takes only a few minutes and helps prevent unexpected bills. Helpful questions to ask include:
                </p>
                <ul className="space-y-2.5 text-base leading-relaxed text-[#334B63]">
                  <li>1. Do I have outpatient mental health or behavioral health benefits on my plan?</li>
                  <li>2. Does my plan cover online telepsychiatry appointments the same way as office visits?</li>
                  <li>3. Have I met my annual deductible, and what is my copay or coinsurance percentage?</li>
                  <li>4. If I use an out-of-network provider, what percentage is reimbursed with a superbill?</li>
                </ul>
              </article>

              {/* Good Faith Estimate Notice */}
              <article className="rounded-lg border border-[#DCE5EC] bg-[#ECF6F6] p-7">
                <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                  Good Faith Estimate Notice (No Surprises Act)
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#334B63]">
                  You have the right to receive a Good Faith Estimate explaining how much your medical and mental health care will cost. Under the law, healthcare providers need to give patients who do not have insurance or who are not using insurance an estimate of the expected charges for medical services, including outpatient psychiatric visits.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#334B63]">
                  You can ask your healthcare provider for a Good Faith Estimate in writing before you schedule a service. If you receive a bill that is at least $400 more than your Good Faith Estimate, you can dispute the bill. Save a copy or picture of your Good Faith Estimate. For questions or more information about your right to a Good Faith Estimate, visit cms.gov/nosurprises.
                </p>
              </article>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-lg border border-[#DCE5EC] bg-white p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  Have Coverage Questions?
                </h2>
                <p className="text-sm leading-relaxed text-[#334B63]">
                  Request an appointment and let us know whether you plan to use insurance or self-pay, or email {SITE_CONFIG.email}.
                </p>
                <a
                  {...navLink('/contact')}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0D7A7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#095C5C]"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-lg border border-[#132F54] bg-[#0B1F3A] p-6 text-white space-y-2">
                <h2 className="font-display text-sm font-semibold text-[#7AD3D3]">
                  Urgent &amp; Crisis Support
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
