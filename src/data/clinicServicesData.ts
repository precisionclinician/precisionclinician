import type { ClinicServiceSpec } from '../types/clinic.ts';
import { SITE_CONFIG } from './siteConfig.ts';

const visitLengthNote = SITE_CONFIG.firstVisitLength
  ? `Your initial visit typically lasts ${SITE_CONFIG.firstVisitLength} so we never have to hurry through your story.`
  : 'Your initial visit is paced gently so you have plenty of time to share what matters most.';

const followUpNote = SITE_CONFIG.followUpLength
  ? `Follow-up visits typically last ${SITE_CONFIG.followUpLength}.`
  : 'Follow-up visits give us dedicated time to check how you are feeling and adjust your plan.';

export const CLINIC_SERVICES: ClinicServiceSpec[] = [
  {
    route: '/services/psychiatric-evaluation',
    shortTitle: 'Psychiatric Evaluation',
    headline: 'Comprehensive Psychiatric Evaluations',
    shortDescription:
      'An unhurried first conversation to understand your symptoms, medical background, sleep, and daily life before recommending any treatment.',
    imageKey: 'evaluation',
    intro:
      'Starting psychiatric care can feel intimidating when you are used to rushed ten-minute appointments. A comprehensive psychiatric evaluation is a calm, respectful conversation focused on understanding the whole picture of what you are experiencing. Rather than jumping to quick labels, your clinician listens carefully to your history, daily routines, physical health, and personal goals so you leave with clear explanations and practical options.',
    whoItHelps: [
      'Adults seeking clarity after months or years of persistent anxiety, low mood, focus struggles, or sleep problems',
      'Individuals looking for a thoughtful second opinion on an earlier diagnosis or treatment plan',
      'Patients whose therapist or primary care doctor suggested meeting with a psychiatric specialist',
      'People unsure whether therapy alone, lifestyle adjustments, medication, or a mix of supports would fit best',
    ],
    commonReasons: [
      'Overlapping symptoms such as trouble concentrating alongside worry, exhaustion, or poor sleep',
      'Major life transitions, postpartum changes, grief, or chronic burnout affecting daily functioning',
      'Questions about whether past treatments did not help because the underlying picture was incomplete',
      'Desire for a clear, plain-language summary you can share with your therapist or family',
    ],
    careApproach: [
      'Full Clinical History: We review emotional patterns, sleep quality, medical conditions, family history, and past treatments in plain language.',
      'Whole-Person Context: Stressors at work or home, nutrition, thyroid or medical factors, and trauma history are weighed alongside mental health symptoms.',
      'Collaborative Plan: At the end of the evaluation, we explain our impressions openly and discuss options together—whether that includes therapy referrals, behavioral strategies, lab checks with your primary doctor, or considering medication.',
      'Care Coordination: With your written consent, we send a summary to your therapist or primary care clinician so everyone supporting you stays aligned.',
    ],
    firstVisitOverview: `${visitLengthNote} Before we meet, you complete simple online intake forms at home so our time together goes toward conversation rather than paperwork. You do not need to prepare a perfect speech—you can simply share what feels hardest right now and what you hope feels different in the months ahead.`,
    faqs: [
      {
        question: 'Does booking an evaluation mean I have to start medication?',
        answer:
          'No. An evaluation is an assessment and conversation. You are never pressured into medication, and we always talk through non-medication options as well.',
      },
      {
        question: 'Can I bring a partner or family member to part of the appointment?',
        answer:
          'Yes, if you want someone you trust to join for part of the session to share perspective or take notes, just let us know.',
      },
      {
        question: 'What if I have already seen other doctors?',
        answer:
          'Having brief notes from prior visits or a list of past treatments can be helpful, though it is completely fine if you only remember the basics.',
      },
    ],
    relatedServices: ['/services/medication-management', '/services/telepsychiatry', '/services/adhd-evaluation'],
    relatedConditions: ['/conditions/anxiety', '/conditions/depression', '/conditions/adhd'],
  },
  {
    route: '/services/medication-management',
    shortTitle: 'Medication Management',
    headline: 'Thoughtful Psychiatric Medication Management',
    shortDescription:
      'Careful, shared decision-making around whether psychiatric medication fits your goals, with close attention to side effects and steady follow-up.',
    imageKey: 'services',
    intro:
      'Deciding to try, adjust, or taper a psychiatric medication is a personal choice that deserves careful guidance. Medication management at Precision Clinician Psychiatry is never a one-size-fits-all checklist. We explain how different classes of options work in plain words, review potential benefits and possible side effects honestly, and check in regularly so your treatment feels safe, measured, and tailored to your daily life.',
    whoItHelps: [
      'Adults considering medication for the first time who want calm, unhurried answers to every question',
      'Patients already taking psychiatric medication who feel their current plan is not helping enough or causes uncomfortable side effects',
      'Individuals looking to simplify multiple prescriptions or thoughtfully discuss tapering when appropriate',
      'People working closely with a talk therapist who want medical support coordinated alongside therapy',
    ],
    commonReasons: [
      'Symptoms of anxiety, depression, OCD, panic, or mood shifts that still interfere with work, sleep, or relationships despite therapy',
      'Side effects such as daytime drowsiness, restlessness, or digestive upset from past trials',
      'Need for careful monitoring around other medical prescriptions or health conditions',
      'Wanting steady, predictable follow-up rather than feeling left on autopilot between refills',
    ],
    careApproach: [
      'Shared Decision-Making: You are an active partner at every step. We discuss options clearly and respect your pace and preferences.',
      'Start Low and Monitor Closely: Any adjustment is paired with clear expectations on what to watch for during the first few weeks.',
      'Attention to Overall Health: We consider sleep, caffeine, alcohol, medical history, and interactions with primary care prescriptions.',
      'Therapist Collaboration: With your permission, we stay in touch with your therapist so medication supports the deeper work happening in counseling.',
    ],
    firstVisitOverview: `Every medication management path starts with a full initial evaluation so we understand your history before making any recommendation. ${followUpNote} Between appointments, you know how to reach our office if a practical question comes up.`,
    faqs: [
      {
        question: 'Will you simply hand me a prescription in five minutes?',
        answer:
          'No. Any medication recommendation comes after a full psychiatric evaluation, and follow-ups allow real time to talk through how you are sleeping, functioning, and feeling.',
      },
      {
        question: 'What happens if a medication causes side effects?',
        answer:
          'We want to hear from you promptly. During follow-ups—or earlier if needed—we review what you are noticing and talk through safe adjustments.',
      },
      {
        question: 'Do you prescribe every type of psychiatric medication?',
        answer:
          SITE_CONFIG.controlledSubstancePolicy
            ? SITE_CONFIG.controlledSubstancePolicy
            : 'Treatment recommendations are made individually after an in-depth evaluation and follow all applicable federal and state prescribing guidelines.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/telepsychiatry'],
    relatedConditions: ['/conditions/depression', '/conditions/bipolar-disorder', '/conditions/ocd'],
  },
  {
    route: '/services/telepsychiatry',
    shortTitle: 'Telepsychiatry',
    headline: 'Private Online Psychiatric Appointments',
    shortDescription:
      'Meet with your psychiatric clinician over secure, encrypted video from home or any quiet, private space without a long commute.',
    imageKey: 'telehealth',
    intro:
      'Getting to an in-person clinic during a busy workday—or when anxiety, exhaustion, or caregiving responsibilities make travel difficult—can keep people from getting care. Telepsychiatry brings the same unhurried, respectful psychiatric evaluation and follow-up care to you through a private, HIPAA-aligned video visit. You can speak openly from a quiet space where you feel comfortable.',
    whoItHelps: [
      'Working adults, parents, caregivers, and students who need appointments without hours lost in traffic or waiting rooms',
      'People living in areas where local psychiatric appointments have months-long waitlists',
      'Individuals experiencing panic attacks, agoraphobia, or severe fatigue that make leaving home harder',
      'Patients who value steady continuity of care from home across seasons and work schedules',
    ],
    commonReasons: [
      'Desire for discreet mental health visits without sitting in a crowded waiting room',
      'Consistent follow-up appointments that fit neatly around work or family commitments',
      'Access to specialty psychiatric evaluations and ongoing medication support remotely',
      'Clear, reliable communication without sacrificing personal warmth',
    ],
    careApproach: [
      'Simple Technology: You join via a secure browser or video link on your computer, tablet, or smartphone—no complicated software setup.',
      'Same Depth as In-Person Care: Video visits include the same unhurried diagnostic conversation, history review, and collaborative planning.',
      'Privacy First: Visits are never recorded, and sessions take place over encrypted connections aligned with HIPAA privacy rules.',
      'Coordinated Local Care: When routine lab work or vital signs are helpful, we coordinate cleanly with your local primary care clinic or nearby lab.',
    ],
    firstVisitOverview: `Before your telepsychiatry appointment, choose a private, quiet room with reliable internet and have a list of any current medications or supplements nearby. Your clinician checks your physical location at the start of the call to meet safety and licensure standards, then moves smoothly into your conversation.`,
    faqs: [
      {
        question: 'Is online psychiatry as thorough as seeing someone in an office?',
        answer:
          'Yes. Psychiatric care relies on careful listening, clinical observation, and conversation. Secure video allows detailed evaluations and steady follow-up.',
      },
      {
        question: 'Where do I need to be located during my video visit?',
        answer:
          'State licensing rules require that you are physically located in a state where your clinician holds an active license at the time of your appointment.',
      },
      {
        question: 'What if my internet disconnects during a session?',
        answer:
          'We confirm your callback phone number at the start of every visit so we can reconnect quickly or finish safely by phone if video drops.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/medication-management'],
    relatedConditions: ['/conditions/anxiety', '/conditions/panic-attacks', '/conditions/insomnia'],
  },
  {
    route: '/services/adhd-evaluation',
    shortTitle: 'Adult ADHD Evaluation',
    headline: 'Thoughtful ADHD Evaluations for Adults',
    shortDescription:
      'A careful, balanced assessment looking at lifelong attention patterns, sleep, anxiety, and mood before jumping to conclusions.',
    imageKey: 'about',
    intro:
      'Many adults reach out wondering whether lifelong struggles with focus, time blindness, forgetfulness, or mental restlessness might be ADHD. Because anxiety, depression, chronic sleep loss, trauma, and burnout can all look very similar to attention challenges on the surface, a rushed ten-minute checklist is not enough. We take the time to understand your full timeline from school years to adult life so you receive an honest, well-grounded answer.',
    whoItHelps: [
      'Adults who have long felt they work twice as hard as peers to stay organized, meet deadlines, or finish everyday tasks',
      'People whose symptoms were overlooked earlier in life because they masked difficulties or performed well in structured school settings',
      'Individuals wondering whether focus issues come from ADHD, anxiety, poor sleep, or a combination of factors',
      'Patients seeking a structured, clinical assessment rather than an automated online quiz',
    ],
    commonReasons: [
      'Difficulty starting or finishing projects, misplacing essentials, or feeling mentally scattered during conversations',
      'Emotional overwhelm, procrastination cycles, and exhaustion from constantly trying to catch up',
      'Wondering why past anxiety or mood treatments helped only partially while attention struggles remained',
      'Desire for a clear care roadmap that covers behavioral strategies, workplace accommodations guidance, and medical options when appropriate',
    ],
    careApproach: [
      'Developmental & Adult History: We look closely at patterns across childhood, adolescence, college, work, and home life.',
      'Differential Assessment: We carefully screen for sleep disorders, generalized anxiety, mood conditions, and medical contributors that mimic inattention.',
      'Structured Rating Scales: Validated adult questionnaires complement our clinical interview rather than replacing human judgment.',
      'Balanced Next Steps: Following the evaluation, we walk through findings in plain language and build a practical care plan tailored to your goals.',
    ],
    firstVisitOverview: `${visitLengthNote} Bring any helpful context you have, such as brief memories of school report cards or examples of daily bottlenecks at work or home. Please note that evaluations focus on accurate understanding first; any treatment decision is discussed thoughtfully after a complete clinical review.`,
    faqs: [
      {
        question: 'Can an adult have ADHD even if they did okay in school?',
        answer:
          'Yes. Many bright or conscientious people compensate during childhood with extra hours or family structure, only to hit a wall when adult responsibilities multiply.',
      },
      {
        question: 'Is an ADHD evaluation finished in one visit?',
        answer:
          'Often the clinical interview and questionnaires provide clear answers in the initial evaluation, though sometimes a second visit or additional records help confirm the picture.',
      },
      {
        question: 'Does an ADHD evaluation guarantee a specific prescription?',
        answer:
          SITE_CONFIG.controlledSubstancePolicy
            ? SITE_CONFIG.controlledSubstancePolicy
            : 'No evaluation guarantees a specific medication. Your clinician recommends options only when clinically appropriate and safe after a full assessment.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/medication-management'],
    relatedConditions: ['/conditions/adhd', '/conditions/anxiety', '/conditions/stress-and-burnout'],
  },
];

export const CARE_PRINCIPLES = [
  {
    title: 'Unhurried Visits',
    description:
      'Appointments are scheduled with breathing room so you can share full context instead of rushing through a five-minute checklist.',
  },
  {
    title: 'Plain Explanations',
    description:
      'We explain diagnostic impressions, test options, and treatment trade-offs in everyday words without hiding behind medical jargon.',
  },
  {
    title: 'Shared Decisions',
    description:
      'You are part of every choice. We review non-medication supports alongside medication options and move at a pace you are comfortable with.',
  },
  {
    title: 'Private & Confidential',
    description:
      'Visits and records are protected under HIPAA privacy standards, and public website forms never ask for sensitive health history.',
  },
  {
    title: 'Coordinated Care',
    description:
      'With your written consent, we communicate clearly with your therapist and primary care doctor so your support team works together.',
  },
];

export const FIRST_VISIT_TIMELINE = [
  {
    step: '01',
    title: 'Reach Out Online or by Phone',
    detail:
      'Submit a short appointment request with your name, contact info, and state—no private medical history needed upfront.',
  },
  {
    step: '02',
    title: 'Complete Simple Intake Forms',
    detail:
      'Before your appointment, fill out secure intake paperwork from home so your visit is spent talking, not filling out clipboards.',
  },
  {
    step: '03',
    title: 'Your Initial Psychiatric Visit',
    detail: SITE_CONFIG.firstVisitLength
      ? `Spend ${SITE_CONFIG.firstVisitLength} walking through your symptoms, history, sleep, and daily goals with your clinician.`
      : 'Take unhurried time with your clinician to review your symptoms, medical background, and what you want to feel better.',
  },
  {
    step: '04',
    title: 'Clear Follow-Up Plan',
    detail: SITE_CONFIG.followUpLength
      ? `Leave with next steps we chose together and steady ${SITE_CONFIG.followUpLength} follow-ups to track how things go.`
      : 'Leave with a personalized plan we built together, plus regular check-ins to adjust safely as life changes.',
  },
];
