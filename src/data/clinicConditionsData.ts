import type { ClinicConditionSpec } from '../types/clinic.ts';
import { SITE_CONFIG } from './siteConfig.ts';

const visitSentence = SITE_CONFIG.firstVisitLength
  ? `Your first evaluation lasts ${SITE_CONFIG.firstVisitLength} and starts with listening.`
  : 'Your first evaluation moves at a calm pace and starts with listening.';

export const CLINIC_CONDITIONS: ClinicConditionSpec[] = [
  {
    route: '/conditions/anxiety',
    name: 'Anxiety',
    shortCardDescription:
      'Persistent worry, restlessness, muscle tension, and racing thoughts that make everyday life feel exhausting.',
    headline: 'Anxiety Care & Psychiatric Support',
    intro:
      'Living with constant worry feels like running a motor that never shuts off. Occasional nervousness before a major event is human, but when anxiety lingers for weeks, disrupts sleep, or makes routine decisions feel overwhelming, compassionate psychiatric care can help you understand what is driving it and find steady ground.',
    whoItHelps:
      'Adults experiencing ongoing generalized anxiety, social anxiety, health worry, or physical tension who want thoughtful assessment and personalized care.',
    commonSigns: [
      'Frequent, hard-to-control worry about work, family, health, or everyday errands',
      'Feeling physically keyed up, restless, or easily startled throughout the day',
      'Muscle tightness in the jaw, neck, or shoulders, or frequent stomach discomfort',
      'Trouble falling or staying asleep because thoughts keep replaying',
      'Avoiding helpful opportunities or social plans just to keep discomfort away',
    ],
    howCareApproachesIt: [
      'Thorough Evaluation: We explore how long worry has been present and check for contributors such as thyroid shifts, sleep disruption, burnout, or trauma.',
      'Therapy & Lifestyle Foundations: Cognitive-behavioral therapy, grounding skills, sleep hygiene, and caffeine moderation often work alongside clinical care.',
      'Medication Options When Appropriate: When daily life stays impaired, your clinician discusses safe, non-habit-forming or evidence-informed options plainly.',
      'Steady Follow-Up: Regular check-ins ensure any plan feels manageable and adjusts as stress levels change.',
    ],
    firstVisitOverview: `${visitSentence} We talk about when worry shows up most, how it affects your body and sleep, and what practical relief would look like for you.`,
    faqs: [
      {
        question: 'How do I know if my anxiety warrants seeing a psychiatrist?',
        answer:
          'If worry, tension, or avoidance has lasted several weeks or is interfering with your sleep, work, or relationships, an evaluation can give you helpful clarity.',
      },
      {
        question: 'Do you work alongside my talk therapist?',
        answer:
          'Yes. Many patients see a therapist weekly and meet with us for diagnostic clarity or medication support, coordinated with your written permission.',
      },
      {
        question: 'Is this page a way to diagnose myself?',
        answer:
          'No. General educational notes cannot diagnose anxiety. A personal clinical evaluation is the safest way to understand what you are experiencing.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/medication-management', '/services/telepsychiatry'],
    relatedConditions: ['/conditions/panic-attacks', '/conditions/insomnia', '/conditions/stress-and-burnout'],
  },
  {
    route: '/conditions/depression',
    name: 'Depression',
    shortCardDescription:
      'Ongoing sadness, low energy, heaviness, or losing interest in activities and people you usually care about.',
    headline: 'Depression Care & Psychiatric Evaluation',
    intro:
      'Depression is far more than a passing bad week. It can feel like moving through heavy fog, waking up already tired, or feeling disconnected from things that used to bring warmth. Seeking support does not mean you failed to push hard enough—it means you deserve attentive medical care that treats your experience with respect.',
    whoItHelps:
      'Adults experiencing persistent low mood, emotional numbness, seasonal dips, postpartum mood shifts, or burnout that has deepened into ongoing heaviness.',
    commonSigns: [
      'Feeling persistently down, empty, or unusually irritable for two weeks or longer',
      'Losing interest or pleasure in hobbies, conversations, or routines you used to enjoy',
      'Changes in sleep or appetite—sleeping far more than usual or waking early without rest',
      'Low physical energy, slowed thinking, or guilt over everyday tasks feeling harder',
      'Difficulty concentrating at work or feeling hopeless about the future',
    ],
    howCareApproachesIt: [
      'Careful Differential Review: We distinguish unipolar depression from bipolar spectrum patterns, grief, sleep apnea, or medical fatigue before choosing a path.',
      'Individualized Care Planning: Depending on severity and personal preference, plans may pair psychotherapy referrals, structured routine support, and medication options.',
      'Close Early Follow-Up: Because mood recovery takes patience, we check in thoughtfully to monitor comfort, sleep, and gradual progress.',
      'Safety & Crisis Awareness: If dark thoughts or thoughts of self-harm ever arise, we build clear support steps together—and remind every visitor that 988 is always available in urgent moments.',
    ],
    firstVisitOverview: `${visitSentence} You do not have to minimize how tired you feel. We move step by step through your history and pick realistic, gentle next actions together.`,
    faqs: [
      {
        question: 'What if past depression treatments did not seem to work?',
        answer:
          'We carefully review what was tried, how long it was taken, and whether overlapping conditions such as sleep issues or bipolar patterns were considered.',
      },
      {
        question: 'Can I book a telehealth visit if getting out of bed feels exhausting?',
        answer:
          'Yes. Telepsychiatry allows you to meet privately from home without the added weight of driving to an office.',
      },
      {
        question: 'Does feeling depressed always require long-term medication?',
        answer:
          'Not always. Duration and treatment choice depend on your personal history, severity, and goals, which we discuss openly.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/medication-management', '/services/telepsychiatry'],
    relatedConditions: ['/conditions/anxiety', '/conditions/bipolar-disorder', '/conditions/insomnia'],
  },
  {
    route: '/conditions/adhd',
    name: 'ADHD',
    shortCardDescription:
      'Lifelong patterns of scattered focus, missed details, mental restlessness, and trouble organizing daily tasks.',
    headline: 'Adult ADHD Psychiatric Care',
    intro:
      'Adult ADHD often hides behind perfectionism, late nights catching up on work, and quiet frustration over why simple administrative tasks feel monumental. Whether you were diagnosed years ago or are only now connecting the dots in adulthood, thoughtful psychiatric care looks beyond quick labels to give you practical, evidence-informed support.',
    whoItHelps:
      'Adults seeking diagnostic clarity, second opinions, or ongoing medical and behavioral management for attention and executive function challenges.',
    commonSigns: [
      'Frequently losing track of deadlines, appointments, keys, or multi-step instructions',
      'Starting several tasks at once and struggling to finish routine paperwork',
      'Feeling mentally restless or easily distracted even when trying hard to focus',
      'Chronic procrastination followed by intense last-minute stress',
      'Emotional reactivity or feeling overwhelmed by clutter and competing demands',
    ],
    howCareApproachesIt: [
      'Comprehensive Assessment: We review lifelong attention history alongside anxiety, mood, and sleep to make sure the diagnosis fits accurately.',
      'Practical Skill Support: Coaching strategies, external reminders, and therapy referrals help build sustainable daily habits.',
      'Medical Options When Appropriate: Your clinician reviews all appropriate treatment classes, benefits, and safety monitoring clearly.',
      'Steady Check-Ins: Follow-up visits look at work focus, sleep, appetite, and blood pressure or medical safety markers where relevant.',
    ],
    firstVisitOverview: `${visitSentence} We ask about both childhood and current daily patterns so you leave with honest clinical perspective rather than guesswork.`,
    faqs: [
      {
        question: 'Why do you ask about childhood during an adult ADHD evaluation?',
        answer:
          'ADHD begins in development, so looking at early school and home patterns helps distinguish lifelong ADHD from newer stress, sleep loss, or anxiety.',
      },
      {
        question: 'Do you treat adults who were already diagnosed years ago?',
        answer:
          'Yes. We review your prior records and current needs during a comprehensive intake before establishing ongoing care.',
      },
      {
        question: 'Are medications the only option for adult ADHD?',
        answer:
          'No. Many adults benefit from behavioral organization tools, therapy, and sleep support either on their own or alongside medical treatment.',
      },
    ],
    relatedServices: ['/services/adhd-evaluation', '/services/psychiatric-evaluation', '/services/medication-management'],
    relatedConditions: ['/conditions/anxiety', '/conditions/stress-and-burnout', '/conditions/insomnia'],
  },
  {
    route: '/conditions/bipolar-disorder',
    name: 'Bipolar Disorder',
    shortCardDescription:
      'Distinct shifts between periods of low mood and episodes of elevated energy, reduced need for sleep, or racing thoughts.',
    headline: 'Bipolar Disorder Psychiatric Care',
    intro:
      'Living with bipolar disorder—or wondering whether unpredictable shifts in energy, sleep, and mood fit a bipolar spectrum pattern—requires careful, steady psychiatric partnership. Accurate diagnosis matters deeply because approaches that help simple depression can sometimes destabilize mood when underlying hypomania or mania has been missed.',
    whoItHelps:
      'Adults diagnosed with Bipolar I or II looking for reliable outpatient follow-up, as well as people seeking clarity after mood swings or uneven responses to past care.',
    commonSigns: [
      'Periods of depressive heaviness alternating with days or weeks of unusually high energy or confidence',
      'Going with far less sleep than normal while still feeling wired or driven',
      'Fast, pressured speech, racing ideas, or taking on too many risky projects at once',
      'Noticeable irritability or impulsive spending during high-energy stretches',
      'Family history of bipolar spectrum conditions paired with early-onset mood episodes',
    ],
    howCareApproachesIt: [
      'Detailed Mood Timeline: We walk carefully through past highs, lows, sleep patterns, and treatment responses to reach an accurate clinical view.',
      'Mood Stabilization Focus: Care centers on steady long-term balance, protecting sleep rhythms, and monitoring safely.',
      'Collaborative Routine & Therapy: Social rhythm stability and therapy coordination play an important role alongside medical support.',
      'Proactive Follow-Up: Regular check-ins help catch early shifts in sleep or energy before a full episode develops.',
    ],
    firstVisitOverview: `${visitSentence} We take extra care reviewing how past treatments affected your sleep and energy so future steps feel grounded and safe.`,
    faqs: [
      {
        question: 'How is bipolar disorder different from ordinary mood swings?',
        answer:
          'Normal reactions come and go within hours or a day. Bipolar mood episodes involve sustained changes in sleep, energy, thinking speed, and behavior lasting several days or weeks.',
      },
      {
        question: 'Can bipolar disorder be managed in an outpatient clinic?',
        answer:
          'Yes, many adults maintain stable daily lives with consistent outpatient psychiatric follow-up, sleep routines, and therapy.',
      },
      {
        question: 'Why does sleep matter so much in bipolar care?',
        answer:
          'Changes in sleep are often both an early warning sign and a trigger for mood shifts, so protecting regular sleep is a core part of care.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/medication-management'],
    relatedConditions: ['/conditions/depression', '/conditions/insomnia', '/conditions/anxiety'],
  },
  {
    route: '/conditions/ptsd-and-trauma',
    name: 'PTSD & Trauma',
    shortCardDescription:
      'Lingering distress, hypervigilance, nightmares, or emotional numbness following frightening or overwhelming events.',
    headline: 'Trauma-Informed Psychiatric Care & PTSD Support',
    intro:
      'After frightening, painful, or deeply destabilizing experiences, the nervous system can stay stuck on high alert long after the danger has passed. Trauma-informed psychiatric care never forces you to relive painful memories in graphic detail during an intake. Instead, we focus on safety, pacing, sleep recovery, and steady coordination with trauma-trained therapists.',
    whoItHelps:
      'Adults navigating post-traumatic stress symptoms, nightmares, startled alertness, or chronic emotional exhaustion following single events or prolonged adversity.',
    commonSigns: [
      'Unwanted intrusive memories, distressing dreams, or sudden emotional flashbacks triggered by reminders',
      'Feeling constantly on guard, scanning rooms, or startling easily at everyday noises',
      'Avoiding places, conversations, or people connected to past events',
      'Emotional numbness, detachment from loved ones, or persistent self-blame',
      'Difficulty sleeping through the night or calming an overactive stress response',
    ],
    howCareApproachesIt: [
      'Trauma-Informed Pacing: You control how much detail you share during your evaluation; feeling safe in the room comes first.',
      'Sleep & Nervous System Support: Addressing nightmares, hyperarousal, and co-occurring depression or panic helps therapy work more smoothly.',
      'Therapy Partnership: Trauma-focused therapies (such as EMDR or cognitive processing) are central, and we coordinate closely with your therapist.',
      'Thoughtful Medical Options: When symptoms remain overwhelming, we review medical supports honestly without rushing.',
    ],
    firstVisitOverview: `${visitSentence} We ask what feels safe to discuss today and focus on practical stabilization, sleep, and realistic next steps.`,
    faqs: [
      {
        question: 'Will I have to describe every traumatic event in detail at my first visit?',
        answer:
          'No. A brief outline of what feels relevant is enough. You never have to retell painful memories before you feel ready.',
      },
      {
        question: 'Can psychiatric care replace trauma therapy?',
        answer:
          'Psychiatric evaluation and medication support often complement trauma therapy rather than replacing it, helping calm hyperarousal and nightmares.',
      },
      {
        question: 'Can I do visits online from a space where I feel safe?',
        answer:
          'Yes. Many patients find telepsychiatry helpful because they can join from their own quiet home environment.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/telepsychiatry', '/services/medication-management'],
    relatedConditions: ['/conditions/anxiety', '/conditions/insomnia', '/conditions/panic-attacks'],
  },
  {
    route: '/conditions/ocd',
    name: 'OCD',
    shortCardDescription:
      'Unwanted intrusive thoughts, doubts, or urges paired with repetitive mental or physical rituals to feel brief relief.',
    headline: 'Obsessive-Compulsive Disorder (OCD) Care',
    intro:
      'Obsessive-Compulsive Disorder is frequently misunderstood as simply liking neatness. In reality, OCD involves distressing, unwanted intrusive thoughts or doubts that trigger intense anxiety, alongside repetitive behaviors or mental checking meant to quiet the fear. We treat OCD without judgment—including taboo, harm, health, or relationship-focused intrusive thoughts that many people feel too embarrassed to mention.',
    whoItHelps:
      'Adults experiencing distressing intrusive thoughts, repetitive checking, washing, counting, reassurance-seeking, or mental reviewing that steals hours of each day.',
    commonSigns: [
      'Sticky, unwanted thoughts or mental images that feel completely out of step with your values',
      'Compulsive checking (locks, appliances, emails), washing, ordering, or repeating actions until they feel "just right"',
      'Mental rituals such as silent counting, praying, or mentally replaying conversations for certainty',
      'Asking loved ones repeatedly for reassurance that nothing bad will happen',
      'Spending an hour or more daily stuck in doubt or ritual loops',
    ],
    howCareApproachesIt: [
      'Accurate Recognition: OCD is often misdiagnosed as general worry. Naming the obsession-compulsion cycle accurately brings immediate relief.',
      'ERP Therapy Coordination: Exposure and Response Prevention (ERP) with a specialized therapist is a cornerstone of OCD care, and we coordinate seamlessly.',
      'Evidence-Informed Medical Support: When intrusive loops remain intense, your clinician discusses standard psychiatric options clearly and patiently.',
      'Respectful Privacy: You can speak openly about intrusive thoughts knowing our clinicians understand how OCD works.',
    ],
    firstVisitOverview: `${visitSentence} You do not need to feel ashamed of any intrusive thought—our clinicians recognize that OCD targets the very things you care about most.`,
    faqs: [
      {
        question: 'Do intrusive thoughts mean I actually want to act on them?',
        answer:
          'No. Intrusive thoughts in OCD are unwanted and distressing precisely because they go against your real values and intentions.',
      },
      {
        question: 'Why does standard talk therapy sometimes miss OCD?',
        answer:
          'Reassurance and open-ended analysis can accidentally feed OCD doubt loops. Specialized ERP therapy alongside thoughtful psychiatric care addresses the cycle directly.',
      },
      {
        question: 'Can OCD care happen via telepsychiatry?',
        answer:
          'Yes. Diagnostic evaluations and medication follow-up for OCD work smoothly via secure video visits.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/medication-management'],
    relatedConditions: ['/conditions/anxiety', '/conditions/panic-attacks', '/conditions/insomnia'],
  },
  {
    route: '/conditions/insomnia',
    name: 'Insomnia',
    shortCardDescription:
      'Ongoing difficulty falling asleep, waking repeatedly through the night, or waking far too early without feeling rested.',
    headline: 'Insomnia & Sleep Psychiatric Care',
    intro:
      'Poor sleep affects almost everything: patience, memory, mood stability, and physical energy. When sleepless nights stretch from days into months, worrying about bedtime itself can start keeping you awake. Psychiatric sleep care looks closely at the whole picture—circadian timing, anxiety, mood shifts, breathing or medical factors, and medications—so you get thoughtful, sustainable guidance.',
    whoItHelps:
      'Adults dealing with chronic trouble falling asleep, 3:00 AM awakenings, restless non-restorative sleep, or sleep disruption linked to anxiety, mood, or shift work.',
    commonSigns: [
      'Taking 30 minutes or longer to fall asleep most nights of the week',
      'Waking up multiple times or lying awake wide-eyed in the early morning hours',
      'Dreading bedtime or watching the clock calculate remaining hours of sleep',
      'Daytime brain fog, irritability, or heavy reliance on caffeine to get through the afternoon',
      'Sleep troubles lingering even when your bedroom is quiet and dark',
    ],
    howCareApproachesIt: [
      'Root-Cause Review: We check whether insomnia stands on its own or connects to anxiety, depression, trauma nightmares, ADHD evening restlessness, or medical causes like sleep apnea.',
      'Behavioral Sleep Foundations: Cognitive Behavioral Therapy for Insomnia (CBT-I) principles and circadian alignment are emphasized first whenever appropriate.',
      'Medication Review: We check current prescriptions and supplements that may quietly fragment sleep before discussing short-term or supportive options.',
      'Sustainable Follow-Up: Goals focus on restoring natural sleep confidence rather than relying on quick fixes.',
    ],
    firstVisitOverview: `${visitSentence} Sharing a rough picture of your bedtime, wake time, caffeine intake, and how long sleep has felt broken helps us map out practical next steps.`,
    faqs: [
      {
        question: 'Should I see a psychiatrist or a sleep clinic for insomnia?',
        answer:
          'If sleep troubles occur alongside anxiety, mood changes, or racing thoughts, a psychiatric evaluation is a strong place to start. If signs point toward snoring or breathing pauses, we coordinate with a medical sleep specialist.',
      },
      {
        question: 'Do you immediately prescribe sleeping pills?',
        answer:
          'No. We explore sleep habits, CBT-I approaches, and underlying mental or medical contributors first, discussing medical options carefully only when appropriate.',
      },
      {
        question: 'Can fixing mood or anxiety improve my sleep?',
        answer:
          'Often yes—sleep and mental health influence each other closely, so treating both together tends to bring steadier results.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/telepsychiatry', '/services/medication-management'],
    relatedConditions: ['/conditions/anxiety', '/conditions/depression', '/conditions/stress-and-burnout'],
  },
  {
    route: '/conditions/panic-attacks',
    name: 'Panic Attacks',
    shortCardDescription:
      'Sudden waves of intense fear with racing heart, shortness of breath, dizziness, or fear of losing control.',
    headline: 'Panic Attacks & Panic Disorder Care',
    intro:
      'A panic attack can feel terrifying—your heart pounds, your chest tightens, and your mind races to worst-case medical fears in seconds. Once a person experiences a few unexpected attacks, the fear of having another one in a store, car, or meeting can gradually shrink their daily world. Calm, knowledgeable psychiatric care helps break that fear cycle.',
    whoItHelps:
      'Adults experiencing sudden spikes of physical panic, persistent fear of future attacks, or increasing avoidance of driving, crowds, or enclosed spaces.',
    commonSigns: [
      'Sudden surges of intense fear peaking within minutes, often without an obvious warning',
      'Pounding heart, shortness of breath, dizziness, trembling, sweating, or tingling hands',
      'Fear of fainting, having a heart emergency, or feeling detached from your surroundings',
      'Changing daily routes, skipping errands, or staying near exits to avoid feeling trapped',
      'Ongoing medical reassurance checks even after emergency visits came back normal',
    ],
    howCareApproachesIt: [
      'Medical Rule-Out Awareness: We work alongside your primary doctor to confirm medical triggers like thyroid or heart rhythm issues have been checked.',
      'Understanding the Alarm System: Learning why panic sensations peak and pass naturally removes much of their power.',
      'Targeted Care Options: Combining breathing and exposure-based therapy with carefully selected medical options helps calm sudden surges.',
      'Gradual Confidence Building: Follow-ups track real-world steps back toward places you have been avoiding.',
    ],
    firstVisitOverview: `${visitSentence} You can join from home via telepsychiatry if travel feels stressful right now, and we will map out gentle, clear support together.`,
    faqs: [
      {
        question: 'Can a panic attack look like a medical emergency?',
        answer:
          'Yes, chest tightness and shortness of breath feel very real. Always seek urgent medical care if you have new chest pain or fainting, and once cleared medically, psychiatric care addresses the panic cycle.',
      },
      {
        question: 'Can I start care online if driving triggers panic?',
        answer:
          'Yes. Telepsychiatry lets you begin evaluations from home while building confidence step by step.',
      },
      {
        question: 'How long does it take to start feeling steadier?',
        answer:
          'Everyone responds on a different timeline, and we never promise fixed results, though many people feel real relief simply from understanding what their nervous system is doing.',
      },
    ],
    relatedServices: ['/services/telepsychiatry', '/services/psychiatric-evaluation', '/services/medication-management'],
    relatedConditions: ['/conditions/anxiety', '/conditions/ptsd-and-trauma', '/conditions/insomnia'],
  },
  {
    route: '/conditions/stress-and-burnout',
    name: 'Stress & Burnout',
    shortCardDescription:
      'Deep emotional and physical exhaustion from prolonged work, caregiving, or life strain that rest alone no longer fixes.',
    headline: 'Chronic Stress & Burnout Psychiatric Care',
    intro:
      'Burnout builds quietly over months of carrying more responsibility than any single person can sustain. A weekend off or a short vacation stops helping, leaving you detached, cynical, irritable, and physically drained. Psychiatric care helps separate ordinary exhaustion from clinical depression, anxiety, or ADHD—and gives you structured support to rebuild steadiness.',
    whoItHelps:
      'Healthcare workers, educators, caregivers, parents, executives, and professionals feeling chronically depleted, overwhelmed, or disconnected from daily life.',
    commonSigns: [
      'Waking up already depleted even after a full night in bed',
      'Feeling detached, numb, or unusually short-tempered with people you care about',
      'Brain fog, forgetfulness, and struggling with small everyday decisions',
      'Physical signs of strain such as tension headaches, jaw clenching, or upset stomach',
      'Feeling unable to unplug mentally even during evenings or days off',
    ],
    howCareApproachesIt: [
      'Clarifying the Full Picture: We assess whether chronic stress has shifted into clinical depression, generalized anxiety, or insomnia.',
      'Realistic Boundary & Recovery Planning: Care includes practical conversations around rest, therapy, and sustainable daily pacing.',
      'Supportive Medical Options When Needed: If mood or sleep disruption keeps recovery stalled, we review targeted, cautious options together.',
      'Judgment-Free Listening: You do not have to pretend everything is fine during your visit.',
    ],
    firstVisitOverview: `${visitSentence} We look at what has been draining your reserves, rule out overlapping mood or sleep conditions, and design manageable next steps.`,
    faqs: [
      {
        question: 'Is burnout a mental health diagnosis?',
        answer:
          'Burnout itself describes occupational or caregiving exhaustion, though prolonged burnout frequently overlaps with clinical anxiety, depression, or chronic insomnia that benefit from care.',
      },
      {
        question: 'Can I book an evaluation even if I am not sure what is wrong?',
        answer:
          'Yes. You do not need a label before reaching out—helping you sort through what is happening is our role.',
      },
      {
        question: 'Are appointments confidential from my employer?',
        answer:
          'Yes. Outpatient psychiatric visits are protected by strict HIPAA medical privacy rules and are never shared with an employer without your written direction.',
      },
    ],
    relatedServices: ['/services/psychiatric-evaluation', '/services/telepsychiatry'],
    relatedConditions: ['/conditions/anxiety', '/conditions/depression', '/conditions/insomnia'],
  },
];
