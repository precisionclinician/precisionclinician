import { Mail, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig.ts';
import type { AppRoute } from '../shared/seoRoutes.ts';

interface HeaderProps {
  activeRoute: AppRoute | '404';
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: '/services', label: 'Services' },
  { route: '/conditions', label: 'Conditions' },
  { route: '/about', label: 'About' },
  { route: '/insurance-and-fees', label: 'Insurance & Fees' },
  { route: '/faq', label: 'FAQ' },
  { route: '/contact', label: 'Contact' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasDarkHero = activeRoute === '/';
  const isSolid = !hasDarkHero || scrolled || mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isSolid
          ? 'border-b border-[#DCE5EC] bg-white/98 text-[#0B1F3A] shadow-sm backdrop-blur-sm'
          : 'border-b border-white/10 bg-transparent text-white'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0D7A7A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-18 w-full max-w-[1760px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-14 2xl:px-24">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className={`font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            isSolid
              ? 'text-[#0B1F3A] focus-visible:outline-[#0D7A7A]'
              : 'text-white focus-visible:outline-white'
          }`}
        >
          {SITE_CONFIG.shortName}
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeRoute === item.route ||
              (item.route === '/services' && activeRoute.startsWith('/services/')) ||
              (item.route === '/conditions' && activeRoute.startsWith('/conditions/'));
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isSolid
                    ? isActive
                      ? 'text-[#0D7A7A] font-semibold focus-visible:outline-[#0D7A7A]'
                      : 'text-[#334B63] hover:text-[#0B1F3A] focus-visible:outline-[#0D7A7A]'
                    : isActive
                      ? 'text-white font-semibold underline decoration-[#7AD3D3] decoration-2 underline-offset-8 focus-visible:outline-white'
                      : 'text-white/90 hover:text-white focus-visible:outline-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          {SITE_CONFIG.phone ? (
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
              className={`hidden md:inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                isSolid
                  ? 'text-[#334B63] hover:text-[#0B1F3A] focus-visible:outline-[#0D7A7A]'
                  : 'text-white/95 hover:text-white focus-visible:outline-white'
              }`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.phone}</span>
            </a>
          ) : (
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className={`hidden 2xl:inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                isSolid
                  ? 'text-[#334B63] hover:text-[#0B1F3A] focus-visible:outline-[#0D7A7A]'
                  : 'text-white/95 hover:text-white focus-visible:outline-white'
              }`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          )}

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0D7A7A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#095C5C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AD3D3]"
          >
            Book an Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md border xl:hidden focus-visible:outline-2 ${
              isSolid
                ? 'border-[#DCE5EC] text-[#0B1F3A] hover:bg-[#EEF3F7] focus-visible:outline-[#0D7A7A]'
                : 'border-white/30 text-white hover:bg-white/10 focus-visible:outline-white'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#DCE5EC] bg-white px-5 py-5 text-[#0B1F3A] xl:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className={`flex min-h-[44px] items-center rounded-md px-3 text-base font-medium ${
                activeRoute === '/' ? 'bg-[#ECF6F6] text-[#0D7A7A]' : 'text-[#0B1F3A] hover:bg-[#EEF3F7]'
              }`}
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`flex min-h-[44px] items-center rounded-md px-3 text-base font-medium ${
                  activeRoute === item.route
                    ? 'bg-[#ECF6F6] text-[#0D7A7A]'
                    : 'text-[#0B1F3A] hover:bg-[#EEF3F7]'
                }`}
              >
                {item.label}
              </a>
            ))}
            {SITE_CONFIG.phone ? (
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                className="mt-2 flex min-h-[44px] items-center gap-2 rounded-md px-3 text-sm font-medium text-[#334B63] hover:bg-[#EEF3F7]"
              >
                <Phone className="h-4 w-4 text-[#0D7A7A]" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phone}</span>
              </a>
            ) : (
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="mt-2 flex min-h-[44px] items-center gap-2 rounded-md px-3 text-sm font-medium text-[#334B63] hover:bg-[#EEF3F7]"
              >
                <Mail className="h-4 w-4 text-[#0D7A7A]" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            )}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/contact');
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0D7A7A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#095C5C]"
            >
              Book an Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
