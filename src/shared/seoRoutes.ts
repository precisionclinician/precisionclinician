import { getCityStateString, SITE_CONFIG } from '../data/siteConfig.ts';

export type AppRoute =
  | '/'
  | '/about'
  | '/services'
  | '/services/psychiatric-evaluation'
  | '/services/medication-management'
  | '/services/telepsychiatry'
  | '/services/adhd-evaluation'
  | '/conditions'
  | '/conditions/anxiety'
  | '/conditions/depression'
  | '/conditions/adhd'
  | '/conditions/bipolar-disorder'
  | '/conditions/ptsd-and-trauma'
  | '/conditions/ocd'
  | '/conditions/insomnia'
  | '/conditions/panic-attacks'
  | '/conditions/stress-and-burnout'
  | '/insurance-and-fees'
  | '/faq'
  | '/contact'
  | '/privacy-policy'
  | '/hipaa-notice'
  | '/terms'
  | '/accessibility';

export interface RouteSeoDefinition {
  path: AppRoute;
  title: string;
  description: string;
  breadcrumbLabel: string;
  parentPath?: AppRoute;
  kind: 'home' | 'about' | 'services-hub' | 'service' | 'conditions-hub' | 'condition' | 'insurance' | 'faq' | 'contact' | 'legal';
  schemaName?: string;
}

export const SITE_ORIGIN = 'https://precisionclinicianpsychiatry.com';
export const OG_IMAGE_PATH = '/images/og-image-1200x630.webp';

const loc = getCityStateString();
const geoSuffix = loc ? ` in ${loc}` : '';

export const SEO_ROUTES: Record<AppRoute, RouteSeoDefinition> = {
  '/': {
    path: '/',
    title: loc
      ? `Psychiatrist in ${loc} | Precision Clinician Psychiatry`
      : 'Online Psychiatrist & Care | Precision Clinician Psychiatry',
    description:
      'Thoughtful psychiatric evaluations, medication management, and telepsychiatry care for adults and families. Schedule a confidential visit today.',
    breadcrumbLabel: 'Home',
    kind: 'home',
  },
  '/about': {
    path: '/about',
    title: 'Our Providers & Approach | Precision Clinician Psychiatry',
    description:
      'Learn about our patient-first philosophy of care, unhurried psychiatric visits, shared decision-making, and coordinated mental health support.',
    breadcrumbLabel: 'About',
    kind: 'about',
  },
  '/services': {
    path: '/services',
    title: 'Psychiatric Services | Precision Clinician Psychiatry',
    description:
      'Explore comprehensive psychiatric evaluations, ongoing medication management, telepsychiatry visits, and adult ADHD evaluations.',
    breadcrumbLabel: 'Services',
    kind: 'services-hub',
  },
  '/services/psychiatric-evaluation': {
    path: '/services/psychiatric-evaluation',
    title: `Psychiatric Evaluation${geoSuffix} | Precision Clinician Psychiatry`,
    description:
      'Comprehensive psychiatric evaluations with time to discuss your history, symptoms, and goals, leading to a clear, personalized care plan.',
    breadcrumbLabel: 'Psychiatric Evaluation',
    parentPath: '/services',
    kind: 'service',
    schemaName: 'Comprehensive Psychiatric Evaluation',
  },
  '/services/medication-management': {
    path: '/services/medication-management',
    title: `Medication Management${geoSuffix} | Precision Clinician Psychiatry`,
    description:
      'Thoughtful, ongoing psychiatric medication management focused on listening carefully, monitoring side effects, and making shared decisions.',
    breadcrumbLabel: 'Medication Management',
    parentPath: '/services',
    kind: 'service',
    schemaName: 'Psychiatric Medication Management',
  },
  '/services/telepsychiatry': {
    path: '/services/telepsychiatry',
    title: 'Online Psychiatrist & Telepsychiatry | Precision Clinician',
    description:
      'Private, HIPAA-aligned online psychiatric appointments by secure video so you can meet with your clinician from the comfort of home.',
    breadcrumbLabel: 'Telepsychiatry',
    parentPath: '/services',
    kind: 'service',
    schemaName: 'Telepsychiatry Appointments',
  },
  '/services/adhd-evaluation': {
    path: '/services/adhd-evaluation',
    title: `ADHD Evaluation for Adults${geoSuffix} | Precision Clinician`,
    description:
      'Thorough adult ADHD evaluations that look at attention, history, sleep, anxiety, and daily functioning before building a treatment plan.',
    breadcrumbLabel: 'ADHD Evaluation',
    parentPath: '/services',
    kind: 'service',
    schemaName: 'Adult ADHD Psychiatric Evaluation',
  },
  '/conditions': {
    path: '/conditions',
    title: 'Mental Health Conditions Treated | Precision Clinician Psychiatry',
    description:
      'Read plain-language guides on how psychiatric care supports anxiety, depression, ADHD, bipolar disorder, PTSD, OCD, insomnia, and panic.',
    breadcrumbLabel: 'Conditions',
    kind: 'conditions-hub',
  },
  '/conditions/anxiety': {
    path: '/conditions/anxiety',
    title: `Anxiety Treatment & Psychiatric Care | Precision Clinician`,
    description:
      'Learn how psychiatric evaluations and individualized treatment plans support adults experiencing persistent worry, tension, and anxiety.',
    breadcrumbLabel: 'Anxiety',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Anxiety Disorders',
  },
  '/conditions/depression': {
    path: '/conditions/depression',
    title: `Depression Treatment & Support | Precision Clinician Psychiatry`,
    description:
      'Compassionate psychiatric care for persistent low mood, fatigue, and loss of interest, combining evaluation, follow-up, and therapy coordination.',
    breadcrumbLabel: 'Depression',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Depressive Disorders',
  },
  '/conditions/adhd': {
    path: '/conditions/adhd',
    title: `Adult ADHD Care & Treatment | Precision Clinician Psychiatry`,
    description:
      'Careful diagnostic assessment and individualized follow-up care for adults navigating attention, focus, organization, and executive function.',
    breadcrumbLabel: 'ADHD',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Attention-Deficit/Hyperactivity Disorder',
  },
  '/conditions/bipolar-disorder': {
    path: '/conditions/bipolar-disorder',
    title: `Bipolar Disorder Psychiatric Care | Precision Clinician`,
    description:
      'Long-term psychiatric evaluation and mood stabilization support tailored to adults living with bipolar spectrum conditions.',
    breadcrumbLabel: 'Bipolar Disorder',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Bipolar Disorder',
  },
  '/conditions/ptsd-and-trauma': {
    path: '/conditions/ptsd-and-trauma',
    title: `PTSD & Trauma Psychiatric Care | Precision Clinician Psychiatry`,
    description:
      'Trauma-informed psychiatric evaluation, sleep support, and coordination with trauma therapists for adults healing from distressing experiences.',
    breadcrumbLabel: 'PTSD & Trauma',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Post-Traumatic Stress Disorder',
  },
  '/conditions/ocd': {
    path: '/conditions/ocd',
    title: `OCD Treatment & Psychiatric Support | Precision Clinician`,
    description:
      'Respectful, evidence-informed psychiatric evaluation and ongoing care for intrusive thoughts and repetitive behaviors linked to OCD.',
    breadcrumbLabel: 'OCD',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Obsessive-Compulsive Disorder',
  },
  '/conditions/insomnia': {
    path: '/conditions/insomnia',
    title: `Insomnia & Sleep Psychiatric Care | Precision Clinician`,
    description:
      'Comprehensive evaluation of chronic sleep difficulties alongside mood, anxiety, and daily routines for restorative mental health.',
    breadcrumbLabel: 'Insomnia',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Insomnia and Sleep Disorders',
  },
  '/conditions/panic-attacks': {
    path: '/conditions/panic-attacks',
    title: `Panic Attacks & Panic Disorder Care | Precision Clinician`,
    description:
      'Calm, practical psychiatric support for sudden waves of fear, physical panic symptoms, and avoidance patterns.',
    breadcrumbLabel: 'Panic Attacks',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Panic Disorder',
  },
  '/conditions/stress-and-burnout': {
    path: '/conditions/stress-and-burnout',
    title: `Stress & Burnout Psychiatric Care | Precision Clinician`,
    description:
      'Supportive psychiatric evaluations for chronic workplace or caregiving exhaustion, sleep disruption, and emotional overwhelm.',
    breadcrumbLabel: 'Stress & Burnout',
    parentPath: '/conditions',
    kind: 'condition',
    schemaName: 'Chronic Stress and Burnout',
  },
  '/insurance-and-fees': {
    path: '/insurance-and-fees',
    title: 'Insurance & Fees | Precision Clinician Psychiatry',
    description:
      'Clear guidance on verifying insurance benefits, out-of-network superbills, self-pay options, and your Good Faith Estimate rights.',
    breadcrumbLabel: 'Insurance & Fees',
    kind: 'insurance',
  },
  '/faq': {
    path: '/faq',
    title: 'Frequently Asked Questions | Precision Clinician Psychiatry',
    description:
      'Answers to common patient questions about first appointments, telepsychiatry visits, medications, privacy, and scheduling.',
    breadcrumbLabel: 'FAQ',
    kind: 'faq',
  },
  '/contact': {
    path: '/contact',
    title: 'Book an Appointment | Precision Clinician Psychiatry',
    description:
      'Request a psychiatric appointment online. Share basic contact details safely without sending medical information.',
    breadcrumbLabel: 'Book an Appointment',
    kind: 'contact',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | Precision Clinician Psychiatry',
    description:
      'Website privacy policy explaining what non-medical contact details are collected on precisionclinicianpsychiatry.com.',
    breadcrumbLabel: 'Privacy Policy',
    kind: 'legal',
  },
  '/hipaa-notice': {
    path: '/hipaa-notice',
    title: 'HIPAA Notice of Privacy Practices | Precision Clinician',
    description:
      'Notice of Privacy Practices detailing patient rights and how protected health information is safeguarded during clinical care.',
    breadcrumbLabel: 'HIPAA Notice',
    kind: 'legal',
  },
  '/terms': {
    path: '/terms',
    title: 'Terms of Use | Precision Clinician Psychiatry',
    description:
      'Terms governing use of the Precision Clinician Psychiatry website and general educational mental health resources.',
    breadcrumbLabel: 'Terms of Use',
    kind: 'legal',
  },
  '/accessibility': {
    path: '/accessibility',
    title: 'Accessibility Statement | Precision Clinician Psychiatry',
    description:
      'Our commitment to WCAG 2.2 AA accessibility and equal access across all pages of precisionclinicianpsychiatry.com.',
    breadcrumbLabel: 'Accessibility',
    kind: 'legal',
  },
};

export const ALL_VALID_ROUTES = Object.keys(SEO_ROUTES) as AppRoute[];

export function isValidAppRoute(pathname: string): pathname is AppRoute {
  return pathname in SEO_ROUTES;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What happens during a first psychiatric appointment?',
    answer:
      'Your first visit is a thorough conversation about what brings you in, your medical and mental health history, current stresses, sleep, and daily life. Together, you and your clinician discuss possible explanations and practical next steps without rushing.',
  },
  {
    question: 'Do I have to take medication if I book an evaluation?',
    answer:
      'No. A psychiatric evaluation is an opportunity to understand your symptoms clearly. Medication is only one option among psychotherapy, lifestyle changes, and coordinated support. Decisions are always made together.',
  },
  {
    question: 'How do online telepsychiatry appointments work?',
    answer:
      'You join a private, encrypted video visit from a quiet space using a phone, tablet, or computer. Before the visit, you receive simple check-in instructions and an appointment link.',
  },
  {
    question: 'Can you work together with my therapist or primary care doctor?',
    answer:
      'Yes. With your written permission, we gladly coordinate with your therapist, primary care clinician, or other specialists so your care stays aligned.',
  },
  {
    question: 'How do I check whether my insurance covers appointments?',
    answer:
      'Before your visit, you can call the member services number on the back of your insurance card to ask about outpatient mental health coverage, deductibles, and out-of-network benefits. We can also provide clear visit guidance on our Insurance & Fees page.',
  },
  {
    question: 'What is a Good Faith Estimate for self-pay patients?',
    answer:
      'Under federal law, patients who are uninsured or choosing to pay out of pocket have the right to receive a written Good Faith Estimate showing expected visit charges before scheduled care.',
  },
  {
    question: 'What should I do if I am experiencing a mental health emergency?',
    answer:
      'This website and our appointment request form are not monitored for urgent crises. If you are in immediate danger or thinking about harming yourself, please call or text 988 to reach the Suicide & Crisis Lifeline, or call 911.',
  },
];

export function buildStructuredDataForRoute(
  route: AppRoute | '404',
  origin: string = SITE_ORIGIN,
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');

  const medicalClinic: Record<string, unknown> = {
    '@type': 'MedicalClinic',
    '@id': `${cleanOrigin}/#clinic`,
    name: SITE_CONFIG.brandName,
    url: cleanOrigin,
    email: SITE_CONFIG.email,
    image: `${cleanOrigin}${OG_IMAGE_PATH}`,
    medicalSpecialty: 'Psychiatric',
  };

  if (SITE_CONFIG.phone) {
    medicalClinic.telephone = SITE_CONFIG.phone;
  }
  if (SITE_CONFIG.officeHours) {
    medicalClinic.openingHours = SITE_CONFIG.officeHours;
  }
  if (SITE_CONFIG.address && SITE_CONFIG.city && SITE_CONFIG.state) {
    medicalClinic.address = {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address,
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.state,
      addressCountry: 'US',
    };
  }
  if (SITE_CONFIG.licensedStates && SITE_CONFIG.licensedStates.length > 0) {
    medicalClinic.areaServed = SITE_CONFIG.licensedStates.map((st) => ({
      '@type': 'State',
      name: st,
    }));
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${cleanOrigin}/#website`,
    url: cleanOrigin,
    name: SITE_CONFIG.brandName,
    publisher: { '@id': `${cleanOrigin}/#clinic` },
  };

  if (route === '404') {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [medicalClinic, website],
    });
  }

  const def = SEO_ROUTES[route];
  const graph: Record<string, unknown>[] = [medicalClinic, website];

  if (SITE_CONFIG.providerName) {
    const physician: Record<string, unknown> = {
      '@type': 'Physician',
      name: SITE_CONFIG.providerName,
      medicalSpecialty: 'Psychiatric',
      worksFor: { '@id': `${cleanOrigin}/#clinic` },
    };
    if (SITE_CONFIG.credentials) {
      physician.description = SITE_CONFIG.credentials;
    }
    graph.push(physician);
  }

  if (def.kind === 'service' && def.schemaName) {
    graph.push({
      '@type': 'Service',
      name: def.schemaName,
      serviceType: 'Psychiatric Care',
      description: def.description,
      provider: { '@id': `${cleanOrigin}/#clinic` },
      url: `${cleanOrigin}${def.path}`,
    });
  }

  if (def.kind === 'condition' && def.schemaName) {
    graph.push({
      '@type': 'MedicalWebPage',
      name: def.title,
      description: def.description,
      url: `${cleanOrigin}${def.path}`,
      about: {
        '@type': 'MedicalCondition',
        name: def.schemaName,
      },
    });
  }

  if (route !== '/') {
    const breadcrumbItems: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${cleanOrigin}/`,
      },
    ];
    if (def.parentPath) {
      const parent = SEO_ROUTES[def.parentPath];
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: parent.breadcrumbLabel,
        item: `${cleanOrigin}${parent.path}`,
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: def.breadcrumbLabel,
        item: `${cleanOrigin}${def.path}`,
      });
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: def.breadcrumbLabel,
        item: `${cleanOrigin}${def.path}`,
      });
    }

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });
  }

  if (route === '/' || route === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: HOME_FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
