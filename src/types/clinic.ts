import type { AppRoute } from '../shared/seoRoutes.ts';

export type AppointmentReasonCategory =
  | 'General Psychiatric Evaluation'
  | 'Medication Follow-Up Inquiry'
  | 'Anxiety or Panic Support'
  | 'Depression or Mood Support'
  | 'Adult ADHD Evaluation'
  | 'Sleep or Insomnia Support'
  | 'Stress, Burnout, or Trauma Support'
  | 'Insurance & Self-Pay Question';

export interface ClinicServiceSpec {
  route:
    | '/services/psychiatric-evaluation'
    | '/services/medication-management'
    | '/services/telepsychiatry'
    | '/services/adhd-evaluation';
  shortTitle: string;
  headline: string;
  shortDescription: string;
  imageKey: 'evaluation' | 'services' | 'telehealth' | 'about';
  intro: string;
  whoItHelps: string[];
  commonReasons: string[];
  careApproach: string[];
  firstVisitOverview: string;
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedServices: AppRoute[];
  relatedConditions: AppRoute[];
}

export interface ClinicConditionSpec {
  route:
    | '/conditions/anxiety'
    | '/conditions/depression'
    | '/conditions/adhd'
    | '/conditions/bipolar-disorder'
    | '/conditions/ptsd-and-trauma'
    | '/conditions/ocd'
    | '/conditions/insomnia'
    | '/conditions/panic-attacks'
    | '/conditions/stress-and-burnout';
  name: string;
  shortCardDescription: string;
  headline: string;
  intro: string;
  whoItHelps: string;
  commonSigns: string[];
  howCareApproachesIt: string[];
  firstVisitOverview: string;
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedServices: AppRoute[];
  relatedConditions: AppRoute[];
}

export interface AppointmentFormData {
  fullName: string;
  email: string;
  phone: string;
  stateOfResidence: string;
  preferredContactMethod: 'Email' | 'Phone';
  preferredDaysTimes: string;
  reasonCategory: AppointmentReasonCategory;
  paymentPreference: 'Insurance' | 'Self-Pay' | 'Not Sure Yet';
  companyFax: string; // Honeypot field
}

export interface AppointmentReceipt {
  ok: boolean;
  referenceId: string;
  submittedAt: string;
  recipientEmail: string;
  summary: {
    fullName: string;
    reasonCategory: string;
    stateOfResidence: string;
    preferredContactMethod: string;
  };
}
