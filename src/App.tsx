import { lazy, Suspense, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { SITE_CONFIG } from './data/siteConfig.ts';
import { HomePage } from './pages/HomePage.tsx';
import { isValidAppRoute, SEO_ROUTES, type AppRoute } from './shared/seoRoutes.ts';

const ServicesPages = lazy(() =>
  import('./pages/ServicesPages.tsx').then((m) => ({ default: m.ServicesPages })),
);
const ConditionsPages = lazy(() =>
  import('./pages/ConditionsPages.tsx').then((m) => ({ default: m.ConditionsPages })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage.tsx').then((m) => ({ default: m.AboutPage })),
);
const InsurancePage = lazy(() =>
  import('./pages/InsurancePage.tsx').then((m) => ({ default: m.InsurancePage })),
);
const ContactPage = lazy(() =>
  import('./pages/SupportPages.tsx').then((m) => ({ default: m.ContactPage })),
);
const FaqPage = lazy(() =>
  import('./pages/SupportPages.tsx').then((m) => ({ default: m.FaqPage })),
);
const LegalPolicyPage = lazy(() =>
  import('./pages/SupportPages.tsx').then((m) => ({ default: m.LegalPolicyPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/SupportPages.tsx').then((m) => ({ default: m.NotFoundPage })),
);

function resolveRoute(pathname: string): AppRoute | '404' {
  const cleaned = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return isValidAppRoute(cleaned) ? cleaned : '404';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute | '404'>(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : '/',
  );

  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      activeRoute === '404'
        ? 'Page Not Found | Precision Clinician Psychiatry'
        : SEO_ROUTES[activeRoute].title;
  }, [activeRoute]);

  const navigate = (route: AppRoute) => {
    if (route !== activeRoute) {
      window.history.pushState({}, '', route);
      setActiveRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    if (activeRoute === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (activeRoute === '404') {
      return <NotFoundPage onNavigate={navigate} />;
    }
    if (
      activeRoute === '/services' ||
      activeRoute === '/services/psychiatric-evaluation' ||
      activeRoute === '/services/medication-management' ||
      activeRoute === '/services/telepsychiatry' ||
      activeRoute === '/services/adhd-evaluation'
    ) {
      return <ServicesPages route={activeRoute} onNavigate={navigate} />;
    }
    if (
      activeRoute === '/conditions' ||
      activeRoute === '/conditions/anxiety' ||
      activeRoute === '/conditions/depression' ||
      activeRoute === '/conditions/adhd' ||
      activeRoute === '/conditions/bipolar-disorder' ||
      activeRoute === '/conditions/ptsd-and-trauma' ||
      activeRoute === '/conditions/ocd' ||
      activeRoute === '/conditions/insomnia' ||
      activeRoute === '/conditions/panic-attacks' ||
      activeRoute === '/conditions/stress-and-burnout'
    ) {
      return <ConditionsPages route={activeRoute} onNavigate={navigate} />;
    }
    if (activeRoute === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (activeRoute === '/insurance-and-fees') {
      return <InsurancePage onNavigate={navigate} />;
    }
    if (activeRoute === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }
    if (activeRoute === '/faq') {
      return <FaqPage onNavigate={navigate} />;
    }
    if (
      activeRoute === '/privacy-policy' ||
      activeRoute === '/hipaa-notice' ||
      activeRoute === '/terms' ||
      activeRoute === '/accessibility'
    ) {
      return <LegalPolicyPage page={activeRoute} onNavigate={navigate} />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#0B1F3A]">
        <Header activeRoute={activeRoute} onNavigate={navigate} />

        <main id="main-content" className="flex-1 pb-20 md:pb-0">
          <Suspense
            fallback={
              <div className="mx-auto w-full max-w-[1760px] px-5 py-32 sm:px-8 lg:px-14 2xl:px-24">
                <p className="text-sm text-[#51687F]">Loading page...</p>
              </div>
            }
          >
            {renderPage()}
          </Suspense>
        </main>

        <Footer onNavigate={navigate} />

        {/* Sticky Mobile Bottom CTA Bar with Call/Contact + Book */}
        {activeRoute !== '/contact' && (
          <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2.5 border-t border-[#DCE5EC] bg-white/98 px-4 py-2.5 backdrop-blur-sm md:hidden">
            {SITE_CONFIG.phone ? (
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                className="flex min-h-[44px] items-center justify-center rounded-md border border-[#DCE5EC] bg-white px-3 text-sm font-semibold text-[#0B1F3A]"
              >
                Call Clinic
              </a>
            ) : (
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex min-h-[44px] items-center justify-center rounded-md border border-[#DCE5EC] bg-white px-3 text-sm font-semibold text-[#0B1F3A]"
              >
                Email Us
              </a>
            )}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="flex min-h-[44px] items-center justify-center rounded-md bg-[#0D7A7A] px-3 text-sm font-semibold text-white hover:bg-[#095C5C]"
            >
              Book Visit
            </a>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
