export interface ClinicTestimonial {
  quote: string;
  authorInitials: string;
  context: string;
}

export interface SiteConfig {
  brandName: string;
  shortName: string;
  domain: string;
  siteUrl: string;
  email: string;
  logoPath: string;
  // TODO: Add lead psychiatrist or psychiatric clinician name once verified (e.g., 'Dr. Maya Patel, MD')
  providerName: string | null;
  // TODO: Add clinical credentials (e.g., 'MD, Board-Certified Psychiatrist' or 'PMHNP-BC')
  credentials: string | null;
  // TODO: Add board certification details (e.g., 'American Board of Psychiatry and Neurology')
  boardCertification: string | null;
  // TODO: List states where clinicians hold active licenses (e.g., ['California', 'New York'])
  licensedStates: string[] | null;
  // TODO: Set to 'telehealth', 'in-person', or 'both'
  careFormat: 'telehealth' | 'in-person' | 'both' | null;
  // TODO: Specify patient age groups served (e.g., 'Adults (18+)' or 'Adolescents (14+) and Adults')
  ageGroups: string | null;
  // TODO: Add clinic phone number (e.g., '+1 (555) 234-5678')
  phone: string | null;
  // TODO: Add physical office street address if offering in-person visits
  address: string | null;
  // TODO: Add city if serving an in-person clinic location
  city: string | null;
  // TODO: Add two-letter or full state name if tied to a primary location
  state: string | null;
  // TODO: Add clinic office hours (e.g., 'Monday - Friday, 9:00 AM - 5:00 PM')
  officeHours: string | null;
  // TODO: List accepted insurance plans when credentialed (e.g., ['Aetna', 'Blue Cross Blue Shield'])
  acceptedInsurances: string[] | null;
  // TODO: Add transparent self-pay fees when ready (e.g., { firstVisit: '$325', followUp: '$175' })
  selfPayFees: {
    firstVisit: string;
    followUp: string;
  } | null;
  // TODO: Add standard evaluation duration (e.g., '60 minutes')
  firstVisitLength: string | null;
  // TODO: Add standard follow-up duration (e.g., '25 to 30 minutes')
  followUpLength: string | null;
  // TODO: Set true or false once intake availability is finalized
  newPatientsAccepted: boolean | null;
  // TODO: Set true if patients can book directly without a primary care referral
  noReferralNeeded: boolean | null;
  // TODO: Add your clinic's written controlled substance and stimulant prescribing policy if applicable
  controlledSubstancePolicy: string | null;
  // TODO: Add your verified Google Business Profile review link once live
  googleReviewsUrl: string | null;
  // TODO: Add only real, verified patient testimonials with written consent
  testimonials: ClinicTestimonial[] | null;
  // TODO: Add clinic or provider NPI number if you wish to display it publicly
  npi: string | null;
  // TODO: Add date when medical pages were last reviewed by a named provider (e.g., 'November 2026')
  lastReviewedDate: string | null;
  // TODO: Add verified social profile URLs if maintained
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
  } | null;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Precision Clinician Psychiatry',
  shortName: 'Precision Clinician',
  domain: 'precisionclinicianpsychiatry.com',
  siteUrl: 'https://precisionclinicianpsychiatry.com',
  email: 'admin@precisionclinicianpsychiatry.com',
  logoPath:
    '/assets/aistudio/no_current_you_created_is_not_good_i_need_a_simple_minimal_logo_using_this_precisionclinicianpsychiatry.com_name_for_the_medical_company_use_a_trust_color_like_blue_and_white_or_anu_best_for_that__1__21260b8e.webp',
  providerName: null,
  credentials: null,
  boardCertification: null,
  licensedStates: null,
  careFormat: null,
  ageGroups: null,
  phone: null,
  address: null,
  city: null,
  state: null,
  officeHours: null,
  acceptedInsurances: null,
  selfPayFees: null,
  firstVisitLength: null,
  followUpLength: null,
  newPatientsAccepted: null,
  noReferralNeeded: null,
  controlledSubstancePolicy: null,
  googleReviewsUrl: null,
  testimonials: null,
  npi: null,
  lastReviewedDate: null,
  socialLinks: null,
};

export interface HeroTrustFact {
  title: string;
  detail: string;
}

export function getHeroTrustFacts(): HeroTrustFact[] {
  const formatLabel =
    SITE_CONFIG.careFormat === 'telehealth'
      ? 'Online Telepsychiatry'
      : SITE_CONFIG.careFormat === 'in-person'
        ? 'In-Person Clinic Care'
        : SITE_CONFIG.careFormat === 'both'
          ? 'In-Person & Telehealth'
          : 'Thoughtful Psychiatric Care';

  const formatDetail =
    SITE_CONFIG.licensedStates && SITE_CONFIG.licensedStates.length > 0
      ? `Available in ${SITE_CONFIG.licensedStates.join(', ')}`
      : 'Private outpatient psychiatric consultations';

  const visitTitle = SITE_CONFIG.firstVisitLength
    ? `${SITE_CONFIG.firstVisitLength} First Visit`
    : 'Unhurried Evaluations';

  const visitDetail = SITE_CONFIG.firstVisitLength
    ? 'Dedicated time to review your full history and goals'
    : 'Appointments paced so you have time to be heard';

  const paymentTitle =
    SITE_CONFIG.acceptedInsurances && SITE_CONFIG.acceptedInsurances.length > 0
      ? 'Insurance & Self-Pay'
      : 'Clear Payment Guidance';

  const paymentDetail =
    SITE_CONFIG.acceptedInsurances && SITE_CONFIG.acceptedInsurances.length > 0
      ? 'In-network plans and transparent self-pay options'
      : 'Coverage checks and Good Faith Estimates provided';

  return [
    {
      title: formatLabel,
      detail: formatDetail,
    },
    {
      title: visitTitle,
      detail: visitDetail,
    },
    {
      title: paymentTitle,
      detail: paymentDetail,
    },
    {
      title: 'Confidential Care',
      detail: 'Private visits handled under HIPAA privacy standards',
    },
  ];
}

export function getCityStateString(): string | null {
  if (SITE_CONFIG.city && SITE_CONFIG.state) {
    return `${SITE_CONFIG.city}, ${SITE_CONFIG.state}`;
  }
  return null;
}

export const CRISIS_NOTICE_TEXT =
  'If you are in crisis or thinking about harming yourself, call or text 988 (Suicide & Crisis Lifeline) or call 911. This website and its forms are not monitored for emergencies.';
