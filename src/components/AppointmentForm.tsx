import { AlertCircle, CheckCircle2, Lock, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { CRISIS_NOTICE_TEXT, SITE_CONFIG } from '../data/siteConfig.ts';
import type {
  AppointmentFormData,
  AppointmentReasonCategory,
  AppointmentReceipt,
} from '../types/clinic.ts';

const REASON_CATEGORIES: AppointmentReasonCategory[] = [
  'General Psychiatric Evaluation',
  'Medication Follow-Up Inquiry',
  'Anxiety or Panic Support',
  'Depression or Mood Support',
  'Adult ADHD Evaluation',
  'Sleep or Insomnia Support',
  'Stress, Burnout, or Trauma Support',
  'Insurance & Self-Pay Question',
];

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois',
  'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts',
  'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota',
  'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming',
];

const INITIAL_FORM: AppointmentFormData = {
  fullName: '',
  email: '',
  phone: '',
  stateOfResidence: '',
  preferredContactMethod: 'Email',
  preferredDaysTimes: 'Weekday Mornings',
  reasonCategory: 'General Psychiatric Evaluation',
  paymentPreference: 'Not Sure Yet',
  companyFax: '',
};

export function AppointmentForm() {
  const [form, setForm] = useState<AppointmentFormData>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<AppointmentReceipt | null>(null);

  const stateOptions =
    SITE_CONFIG.licensedStates && SITE_CONFIG.licensedStates.length > 0
      ? SITE_CONFIG.licensedStates
      : US_STATES;

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.stateOfResidence.trim()) {
      errors.stateOfResidence = 'Please select your state of residence.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    const localErrors = validateClient();
    setFieldErrors(localErrors);

    if (Object.keys(localErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(data.message || 'Unable to send your request. Please check your details.');
        return;
      }

      setReceipt(data as AppointmentReceipt);
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setServerError(
        `Connection interrupted. You can also reach our office at ${SITE_CONFIG.email}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-[#DCE5EC] bg-white p-8"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#ECF6F6] text-[#0D7A7A]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#0D7A7A]">
              Request Received · Reference {receipt.referenceId}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B1F3A]">
              Thank You, {receipt.summary.fullName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#334B63]">
              We have received your appointment request and will reach out by{' '}
              <strong className="font-semibold text-[#0B1F3A]">
                {receipt.summary.preferredContactMethod.toLowerCase()}
              </strong>{' '}
              regarding scheduling options. For general scheduling questions, you can email{' '}
              <a
                href={`mailto:${receipt.recipientEmail}`}
                className="font-medium text-[#0D7A7A] underline underline-offset-2"
              >
                {receipt.recipientEmail}
              </a>
              .
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#DCE5EC] pt-5 sm:grid-cols-2 text-sm">
              <div>
                <dt className="text-xs text-[#51687F]">Visit Category</dt>
                <dd className="mt-0.5 font-medium text-[#0B1F3A]">
                  {receipt.summary.reasonCategory}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#51687F]">State of Residence</dt>
                <dd className="mt-0.5 font-medium text-[#0B1F3A]">
                  {receipt.summary.stateOfResidence}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-xs leading-relaxed text-[#51687F]">
              {CRISIS_NOTICE_TEXT}
            </p>

            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#DCE5EC] px-4 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-[#EEF3F7]"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#DCE5EC] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5EC] pb-5">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
            Appointment Request Form
          </h3>
          <p className="mt-1 text-sm text-[#51687F]">
            Requests go directly to {SITE_CONFIG.email}
            {SITE_CONFIG.noReferralNeeded === true ? ' · No referral needed' : ''}
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#0D7A7A]">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Contact Info Only</span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-4 py-3 text-xs leading-relaxed text-[#334B63]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7A7A]" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-[#0B1F3A]">Privacy Notice:</strong> Please do not include medical details, medications or personal health information in this form. Detailed intake forms are shared securely after scheduling.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {serverError}
        </div>
      )}

      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyFax">Leave this field empty</label>
        <input
          id="companyFax"
          name="companyFax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyFax}
          onChange={(e) => setForm({ ...form, companyFax: e.target.value })}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-[#0B1F3A]">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? 'err-fullName' : undefined}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#7D91A6] focus:border-[#0D7A7A] focus:bg-white focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p id="err-fullName" className="mt-1 text-xs text-red-700">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-[#0B1F3A]">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'err-email' : undefined}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#7D91A6] focus:border-[#0D7A7A] focus:bg-white focus:outline-none"
          />
          {fieldErrors.email && (
            <p id="err-email" className="mt-1 text-xs text-red-700">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-[#0B1F3A]">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? 'err-phone' : undefined}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(555) 234-5678"
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-3.5 text-sm text-[#0B1F3A] placeholder:text-[#7D91A6] focus:border-[#0D7A7A] focus:bg-white focus:outline-none"
          />
          {fieldErrors.phone && (
            <p id="err-phone" className="mt-1 text-xs text-red-700">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="stateOfResidence" className="block text-xs font-semibold text-[#0B1F3A]">
            State of Residence *
          </label>
          <select
            id="stateOfResidence"
            name="stateOfResidence"
            required
            aria-invalid={Boolean(fieldErrors.stateOfResidence)}
            aria-describedby={fieldErrors.stateOfResidence ? 'err-state' : undefined}
            value={form.stateOfResidence}
            onChange={(e) => setForm({ ...form, stateOfResidence: e.target.value })}
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-3.5 text-sm text-[#0B1F3A] focus:border-[#0D7A7A] focus:bg-white focus:outline-none"
          >
            <option value="">Select your state</option>
            {stateOptions.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          {fieldErrors.stateOfResidence && (
            <p id="err-state" className="mt-1 text-xs text-red-700">
              {fieldErrors.stateOfResidence}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="preferredContactMethod" className="block text-xs font-semibold text-[#0B1F3A]">
            Preferred Contact Method
          </label>
          <select
            id="preferredContactMethod"
            name="preferredContactMethod"
            value={form.preferredContactMethod}
            onChange={(e) =>
              setForm({
                ...form,
                preferredContactMethod: e.target.value as 'Email' | 'Phone',
              })
            }
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-3.5 text-sm text-[#0B1F3A] focus:border-[#0D7A7A] focus:bg-white focus:outline-none"
          >
            <option value="Email">Email</option>
            <option value="Phone">Phone</option>
          </select>
        </div>

        <div>
          <label htmlFor="preferredDaysTimes" className="block text-xs font-semibold text-[#0B1F3A]">
            Preferred Days &amp; Times
          </label>
          <select
            id="preferredDaysTimes"
            name="preferredDaysTimes"
            value={form.preferredDaysTimes}
            onChange={(e) => setForm({ ...form, preferredDaysTimes: e.target.value })}
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-3.5 text-sm text-[#0B1F3A] focus:border-[#0D7A7A] focus:bg-white focus:outline-none"
          >
            <option value="Weekday Mornings">Weekday Mornings</option>
            <option value="Weekday Midday">Weekday Midday</option>
            <option value="Weekday Afternoons">Weekday Afternoons</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>

        <div>
          <label htmlFor="reasonCategory" className="block text-xs font-semibold text-[#0B1F3A]">
            Reason for Visit (Category Only)
          </label>
          <select
            id="reasonCategory"
            name="reasonCategory"
            value={form.reasonCategory}
            onChange={(e) =>
              setForm({
                ...form,
                reasonCategory: e.target.value as AppointmentReasonCategory,
              })
            }
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-3.5 text-sm text-[#0B1F3A] focus:border-[#0D7A7A] focus:bg-white focus:outline-none"
          >
            {REASON_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="paymentPreference" className="block text-xs font-semibold text-[#0B1F3A]">
            Insurance or Self-Pay Preference
          </label>
          <select
            id="paymentPreference"
            name="paymentPreference"
            value={form.paymentPreference}
            onChange={(e) =>
              setForm({
                ...form,
                paymentPreference: e.target.value as 'Insurance' | 'Self-Pay' | 'Not Sure Yet',
              })
            }
            className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#DCE5EC] bg-[#FAF8F5] px-3.5 text-sm text-[#0B1F3A] focus:border-[#0D7A7A] focus:bg-white focus:outline-none"
          >
            <option value="Insurance">Insurance</option>
            <option value="Self-Pay">Self-Pay</option>
            <option value="Not Sure Yet">Not Sure Yet</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-[#DCE5EC] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={`mailto:${SITE_CONFIG.email}?subject=Appointment%20Request`}
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#334B63] hover:text-[#0D7A7A]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Email: {SITE_CONFIG.email}</span>
        </a>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0D7A7A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#095C5C] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
        >
          {submitting ? 'Sending Request...' : 'Request an Appointment'}
        </button>
      </div>
    </form>
  );
}
