import { Component, type ErrorInfo, type ReactNode } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application boundary caught error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-[#F8FAFB] px-6 py-16 text-[#0B1F3A]">
          <div className="max-w-lg rounded-xl border border-[#DCE5EC] bg-white p-8">
            <p className="text-xs font-semibold text-[#0D7A7A]">Unexpected Display Issue</p>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A]">
              We could not load this view
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#334B63]">
              Please reload the page or contact our team directly at{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-[#0D7A7A] underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0D7A7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#095C5C]"
            >
              Return to Homepage
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
