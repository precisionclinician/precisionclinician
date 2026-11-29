import {
  buildStructuredDataForRoute,
  OG_IMAGE_PATH,
  SEO_ROUTES,
  SITE_ORIGIN,
  type AppRoute,
} from './seoRoutes.ts';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function injectRouteSeoIntoHtml(
  htmlTemplate: string,
  route: AppRoute | '404',
  origin: string = SITE_ORIGIN,
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const isNotFound = route === '404';

  const title = isNotFound
    ? 'Page Not Found | Precision Clinician Psychiatry'
    : SEO_ROUTES[route].title;
  const description = isNotFound
    ? 'The requested page could not be found. Visit Precision Clinician Psychiatry for outpatient psychiatric care and appointment requests.'
    : SEO_ROUTES[route].description;
  const canonicalUrl = isNotFound ? `${cleanOrigin}/404` : `${cleanOrigin}${route}`;
  const robotsContent = isNotFound ? 'noindex, follow' : 'index, follow';
  const ogImageUrl = `${cleanOrigin}${OG_IMAGE_PATH}`;

  const seoHeadBlock = `<!--SEO_HEAD_START-->
    <title>${escapeHtmlAttr(title)}</title>
    <meta name="description" content="${escapeHtmlAttr(description)}" />
    <meta name="robots" content="${robotsContent}" />
    ${!isNotFound ? `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />` : ''}
    ${!isNotFound ? `<link rel="alternate" hreflang="en-US" href="${escapeHtmlAttr(canonicalUrl)}" />` : ''}

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:site_name" content="Precision Clinician Psychiatry" />
    <meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtmlAttr(title)}" />
    <meta property="og:description" content="${escapeHtmlAttr(description)}" />
    <meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtmlAttr(title)}" />
    <meta name="twitter:description" content="${escapeHtmlAttr(description)}" />
    <meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />
    <!--SEO_HEAD_END-->`;

  const schemaJson = buildStructuredDataForRoute(route, cleanOrigin);
  const schemaBlock = `<!--SEO_SCHEMA_START-->
    <script type="application/ld+json" id="pcp-structured-data">
      ${schemaJson}
    </script>
    <!--SEO_SCHEMA_END-->`;

  return htmlTemplate
    .replace(/<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/, seoHeadBlock)
    .replace(/<!--SEO_SCHEMA_START-->[\s\S]*?<!--SEO_SCHEMA_END-->/, schemaBlock);
}
