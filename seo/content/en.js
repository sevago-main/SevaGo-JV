'use strict';
/**
 * English page content. Every claim here is tied to something in the released or merged apps,
 * the public API, or the published Terms (checked 24 Dec 2026). Do not add prices, earnings,
 * speed, safety promises, ratings, user counts or competitor names.
 *
 * Markup allowed in strings: [text](/path) links and **bold**.
 */

const TRUST = 'AI helps you describe your task. It never sets your price.';
const HERO_SUB = 'Describe your task in your own words, in English. SevaGo’s AI understands it, asks one quick question if something is unclear, and sends it to approved Partners near you.';

const HOW_AI = [
  { t: 'Understands you', d: 'Type your task the way you would say it.' },
  { t: 'Asks the right question, only when needed', d: 'If something important is missing, it asks instead of guessing.' },
  { t: 'Suggests the right help', d: 'It points you to the kind of task that fits. You can change it.' },
  { t: 'Keeps tasks safe', d: 'Every task is checked against our safety rules before it’s posted.' },
];

const DEMO = {
  label: 'Example',
  title: 'Post a task',
  typedName: 'Typed task',
  typed: 'Please collect a parcel from the courier office and bring it home.',
  aiName: 'SevaGo AI',
  question: 'By what time do you need it?',
  answer: 'By 6 pm today.',
  done: 'Posted to Partners nearby',
  replay: 'Replay example',
  caption: 'An example. In the app you also choose the place, see the price and pay before your task goes to Partners.',
};

const STEPS_POSTER = [
  { t: 'Describe your task', d: 'Say what you need in your own words. SevaGo’s AI helps you make it clear. You can add photos.' },
  { t: 'Add the place and time', d: 'Choose where it happens, and whether it is for now or for later.' },
  { t: 'Check the price and pay', d: 'You see the price before you pay. Nothing goes to Partners until your payment goes through.' },
  { t: 'A Partner accepts', d: 'Approved Partners nearby are alerted, and the first to accept takes the task. A Partner is not always available.' },
  { t: 'Follow your task', d: 'See its status and chat in the app. Share your start code when the Partner is with you.' },
  { t: 'Approve the work', d: 'Check what was done, then approve. Your payment is released to the Partner after you approve.' },
];

const SCREENS_NOTE = 'App screens with sample data. Your version may look a little different.';

const POSTER_SCREENS = [
  { id: 'poster-home', cap: 'Home', alt: 'SevaGo app Home screen with task categories such as Quick Errands and Human Presence' },
  { id: 'poster-post', cap: 'Post a task', alt: 'Post a task screen asking “What do you need done?” with a text box for your own words' },
  { id: 'poster-tracking', cap: 'Tracking', alt: 'Task details screen showing the Partner, a chat button and a timeline with the task in progress' },
  { id: 'poster-payment', cap: 'Payment', alt: 'Review and pay screen showing the task, the place, the time and the total to pay' },
  { id: 'poster-completion', cap: 'Completion', alt: 'Task details screen showing the task completed and the payment released' },
];

const PARTNER_SCREENS = [
  { id: 'partner-home', cap: 'Home', alt: 'SevaGo Partner Home screen, online, with a list of tasks nearby' },
  { id: 'partner-offer', cap: 'Offer', alt: 'Incoming task offer showing what you earn, distance, duration and Accept and Decline buttons' },
  { id: 'partner-job', cap: 'Active job', alt: 'Active job screen with progress steps, the work needed and a slide button to start travelling' },
];

const TASKS = [
  { href: '/services/queue-standing', t: 'Queue standing', d: 'Someone to wait in line or hold your place.' },
  { href: '/services/pickup-and-drop', t: 'Pickup and drop', d: 'Parcels, groceries and medicines from a shop or pharmacy.' },
  { href: '/services/document-help', t: 'Document help', d: 'Forms, applications and office visits.' },
  { href: '/services/care-and-assistance', t: 'Care and assistance', d: 'Company for a visit and everyday help. Not medical care.' },
];

const MORE_TASKS = 'The app also lists student assistance, business support, digital help, events, property checks and skilled services.';

const SAFETY_POINTS = [
  { t: 'Approved Partners', d: 'SevaGo approves a Partner before they can receive tasks.' },
  { t: 'Start code', d: 'Work starts after you share your code with the Partner.' },
  { t: 'Payment held', d: 'Your payment is released after you approve the work.' },
  { t: 'Chat, SOS and reports', d: 'Chat in the app, use SOS, or report a person or a task.' },
];

const FAQ = [
  { q: 'What is SevaGo?', a: 'SevaGo is an app for getting everyday tasks done. A Poster describes a task and pays in the app, and an approved Partner nearby can accept it. Partners are independent service providers.' },
  { q: 'Which cities is SevaGo in?', a: 'SevaGo is live in [Bengaluru](/bengaluru) and [Coimbatore](/coimbatore). Whether a Partner can take your task depends on who is available near you.' },
  { q: 'Which language can I type my task in?', a: 'The SevaGo app for Posters is in English today.' },
  { q: 'How does the AI help me post a task?', a: 'It reads what you typed, asks a short question if something important is missing, and suggests the kind of task that fits. You check it before you pay. See [AI-assisted posting](/ai-assisted-posting).' },
  { q: 'Does the AI set the price?', a: 'No. SevaGo’s price rules suggest a price, and you choose your budget within the limits the app shows. Those rules may take into account the AI’s reading of how much effort a task needs.' },
  { q: 'When do I pay?', a: 'You see the price and pay in the app before your task goes to Partners.' },
  { q: 'Will a Partner always be available?', a: 'No, we can’t promise that. If nobody has accepted, you can keep waiting or cancel. The app shows what you get back before you confirm a cancellation.' },
  { q: 'When is the Partner paid?', a: 'After you approve the work. If you do not respond, the task is approved automatically after the period shown in the app, so raise any problem before that.' },
  { q: 'What is the start code?', a: 'A code shown to you in the app. Give it to your Partner when they are with you, so the work can start.' },
  { q: 'Can I cancel and get a refund?', a: 'It depends on the stage of the task, and the app shows it before you confirm. After work has started, SevaGo decides case by case. See [Terms: payments and refunds](/terms#payments).' },
  { q: 'Are Partners approved?', a: 'Yes. SevaGo approves a Partner before they can receive tasks. Approval is not a promise about how anyone behaves, so use your judgment when you meet. See [Safety](/safety).' },
  { q: 'Is there an iPhone app?', a: 'The iPhone app for Posters is not on the App Store yet. You can [join the waitlist](/#download). The Partner app is for Android only.' },
  { q: 'Can I call my Partner?', a: 'Calling in the app is not available at the moment. Use the in-app chat.' },
  { q: 'How do I get help with a task?', a: 'Use “Get help with this task” in the app, or write to [team@sevago.co.in](mailto:team@sevago.co.in). See [Contact and support](/contact).' },
  { q: 'How do I delete my account?', a: 'In the app, go to Profile, then Delete account, or write to us. The [Terms](/terms#termination) explain what happens next.' },
];

const faqPick = (...qs) => qs.map((q) => {
  const f = FAQ.find((x) => x.q === q);
  if (!f) throw new Error('unknown FAQ: ' + q);
  return f;
});

const taskRelated = (self) => ({ type: 'cards', h2: 'Other kinds of help', items: TASKS.filter((t) => t.href !== self) });

const pages = [
  {
    key: 'home', path: '/', priority: '1.0', home: true,
    title: 'SevaGo: AI-assisted errands in Bengaluru & Coimbatore',
    description: 'Describe your task in your own words. SevaGo’s AI helps you make it clear and approved Partners nearby can accept it. In Bengaluru and Coimbatore.',
    h1: 'SevaGo: the AI-assisted way to get things done.',
    lead: [HERO_SUB],
    trust: TRUST,
    demo: DEMO,
    sections: [
      { type: 'cards', id: 'ai', h2: 'How our AI helps', items: HOW_AI, more: { href: '/ai-assisted-posting', t: 'More about AI-assisted posting' } },
      { type: 'steps', id: 'how', h2: 'How it works', items: STEPS_POSTER, more: { href: '/how-it-works', t: 'See how it works' } },
      { type: 'screens', id: 'journey', h2: 'The app for Posters', note: SCREENS_NOTE, items: POSTER_SCREENS },
      { type: 'cards', id: 'services', h2: 'What you can get done', items: TASKS, after: MORE_TASKS, tone: 'alt' },
      { type: 'screens', id: 'partners', h2: 'The app for Partners', note: SCREENS_NOTE, items: PARTNER_SCREENS, more: { href: '/partner', t: 'Become a Partner' } },
      { type: 'cards', id: 'safety', h2: 'Safety', items: SAFETY_POINTS, more: { href: '/safety', t: 'Safety and Partner approval' }, tone: 'alt' },
      { type: 'cards', id: 'cities', h2: 'Where SevaGo is live', items: [
        { href: '/bengaluru', t: 'Bengaluru', d: 'Errands and local help in Bengaluru.' },
        { href: '/coimbatore', t: 'Coimbatore', d: 'Errands and local help in Coimbatore.' },
      ] },
      { type: 'download', id: 'download' },
      { type: 'prose', id: 'contact', h2: 'Questions?', paras: ['Read the [FAQ](/faq) or [contact us](/contact).'] },
    ],
  },
  {
    key: 'how', path: '/how-it-works', priority: '0.9', crumb: 'How it works', cta: 'poster',
    title: 'How SevaGo works: post, pay, follow and approve',
    description: 'How to post a task on SevaGo: describe it, add the place, pay in the app, follow your Partner’s progress and approve the work before payment is released.',
    h1: 'How SevaGo works',
    lead: ['Six steps for Posters, from describing a task to approving the finished work.'],
    sections: [
      { type: 'steps', h2: 'For Posters', items: STEPS_POSTER },
      { type: 'prose', h2: 'If something changes', paras: [
        'If nobody has accepted your task yet, you can keep waiting or cancel it.',
        'What you get back if you cancel depends on the stage of the task, and the app shows it before you confirm. After work has started, SevaGo decides case by case. If the work was not done properly, raise it before you approve. See [Terms: payments and refunds](/terms#payments).',
        'Pay only inside SevaGo. A payment made outside the app is not protected.',
      ] },
      { type: 'screens', h2: 'What it looks like', note: SCREENS_NOTE, items: POSTER_SCREENS },
      { type: 'prose', h2: 'For Partners', paras: ['Partners receive an offer that shows what they earn before they accept. See [Become a Partner](/partner).'] },
    ],
  },
  {
    key: 'ai', path: '/ai-assisted-posting', priority: '0.9', crumb: 'AI-assisted posting', cta: 'poster',
    title: 'AI-assisted task posting on SevaGo',
    description: 'Type your task in your own words. SevaGo’s AI helps you describe it, asks only when something is unclear, and never sets your price.',
    h1: 'AI-assisted posting',
    lead: ['Type what you need in your own words, in English. SevaGo’s AI helps turn it into a clear task that a Partner can understand.'],
    trust: TRUST,
    demo: DEMO,
    sections: [
      { type: 'cards', h2: 'How our AI helps', items: HOW_AI },
      { type: 'prose', h2: 'What you stay in charge of', list: [
        'Your words. You can check and edit what your Partner will see.',
        'Your budget. You choose it within the limits the app shows.',
        'The decision to post. Nothing goes to Partners until you pay.',
      ] },
      { type: 'prose', h2: 'What the AI does not do', paras: [
        'It never sets your price. SevaGo’s own price rules suggest one, using things such as the kind of task and how long it takes. Those rules may take into account the AI’s reading of how much effort your task needs.',
        'It does not ask about things you have already said. When something is open, it asks a short question, sometimes a few, with answers you can tap.',
        'It is not the only way to post. If it can’t help at that moment, you can still post your task by filling in the steps yourself.',
      ] },
      { type: 'prose', h2: 'Your words and privacy', paras: ['To help you describe a task, the words you type are processed by an AI service. Please don’t put phone numbers, ID numbers or passwords in a task description. See the [Privacy Policy](/privacy).'] },
    ],
  },
  {
    key: 'safety', path: '/safety', priority: '0.8', crumb: 'Safety',
    title: 'Safety and Partner approval | SevaGo',
    description: 'How SevaGo handles safety: Partner approval, task rules, start codes, payment held until you approve, in-app chat, SOS and reporting.',
    h1: 'Safety and Partner approval',
    lead: ['What the app does to help keep tasks safe, and what stays your call.'],
    sections: [
      { type: 'prose', h2: 'Before a Partner gets tasks', paras: ['SevaGo reviews a Partner’s application and approves it before that Partner can receive tasks. Approval can be withdrawn. It is not a promise about how anyone behaves, so use your judgment when you meet someone.'] },
      { type: 'prose', h2: 'Before a task is posted', paras: ['Every task is checked against our safety rules before it’s posted. Tasks that are unlawful, unsafe, abusive or sexual are not allowed, and some need a change or more detail first. See [Terms: conduct](/terms#conduct).'] },
      { type: 'prose', h2: 'During a task', list: [
        '**Exact address:** the Partner sees it only after accepting.',
        '**Start code:** share it only when your Partner is with you. Work starts after the code.',
        '**Chat:** stays in the app. Phone numbers, email addresses, payment IDs and links are hidden automatically.',
        '**SOS:** the app has an SOS button. In an emergency, call the police or 112 first.',
      ] },
      { type: 'prose', h2: 'Payment', paras: ['Pay only inside SevaGo. Your payment is held until you approve the work. If you do not respond, the task is approved automatically after the period shown in the app.'] },
      { type: 'prose', h2: 'If something goes wrong', paras: ['Report a person or a task in the app, or write to [team@sevago.co.in](mailto:team@sevago.co.in). Complaints can also go to our [Grievance Officer](/terms#grievance).'] },
    ],
  },
  {
    key: 'queue', path: '/services/queue-standing', priority: '0.8', crumb: 'Queue standing', cta: 'poster',
    service: 'Queue standing',
    title: 'Queue standing: someone to wait in line | SevaGo',
    description: 'Ask a SevaGo Partner to wait in a queue or hold your place in Bengaluru or Coimbatore. What to check first and how to write the task.',
    h1: 'Queue standing: someone to wait in line for you',
    lead: ['Post a task for a Partner to wait in a queue or hold a spot, and get on with your day.'],
    sections: [
      { type: 'prose', h2: 'When people use it', list: ['Waiting at a counter or for a token', 'Holding a spot until you arrive', 'Being present for a delivery or a collection', 'Waiting for an appointment to be called'] },
      { type: 'prose', h2: 'Before you post', list: [
        'Check that the place lets someone else wait or act for you. Some counters need you in person.',
        'Say where to stand, the time window and what to do at the front.',
        'Say when the Partner should message you.',
      ] },
      { type: 'steps', h2: 'How it works', items: STEPS_POSTER },
      taskRelated('/services/queue-standing'),
    ],
    faqs: faqPick('Will a Partner always be available?', 'When do I pay?', 'Can I call my Partner?'),
  },
  {
    key: 'pickup', path: '/services/pickup-and-drop', priority: '0.8', crumb: 'Pickup and drop', cta: 'poster',
    service: 'Pickup and drop',
    title: 'Pickup and drop: parcels, groceries, medicines | SevaGo',
    description: 'Post a pickup or drop task on SevaGo: parcels, groceries and medicines from licensed pharmacies, in Bengaluru and Coimbatore.',
    h1: 'Pickup and drop',
    lead: ['A Partner can collect something and bring it to you, or take it where it needs to go.'],
    sections: [
      { type: 'prose', h2: 'What people post', list: ['Collect or send a parcel', 'Buy groceries from a shop', 'Pick up medicines from a licensed pharmacy', 'Carry documents from one place to another'] },
      { type: 'prose', h2: 'Good to know', list: [
        'You pay for the items separately, against the shop bill.',
        'A task is for one Partner, with no second helper. Items over 20 kg need you to help lift.',
        'Partners cannot drive or move your vehicle.',
        'Some things are not allowed. The app checks every task against our safety rules.',
      ] },
      { type: 'steps', h2: 'How it works', items: STEPS_POSTER },
      taskRelated('/services/pickup-and-drop'),
    ],
    faqs: faqPick('Will a Partner always be available?', 'What is the start code?', 'Can I cancel and get a refund?'),
  },
  {
    key: 'documents', path: '/services/document-help', priority: '0.8', crumb: 'Document help', cta: 'poster',
    service: 'Document help',
    title: 'Document help: forms and office visits | SevaGo',
    description: 'Ask a SevaGo Partner for help with applications, passport and RTO errands or government office visits in Bengaluru and Coimbatore.',
    h1: 'Document help',
    lead: ['Help with the running around that paperwork needs: applications, passport and RTO errands and office visits.'],
    sections: [
      { type: 'prose', h2: 'What people post', list: ['Submit or collect a form at an office', 'Help with an application', 'Passport or RTO related errands', 'Wait in a queue at an office'] },
      { type: 'prose', h2: 'Good to know', list: [
        'SevaGo is not a government service and is not linked to any government office. We cannot promise an approval or a date.',
        'Some steps need you in person, or a written authorisation. Check with the office first.',
        'Never share a one-time code or a password with anyone.',
      ] },
      { type: 'steps', h2: 'How it works', items: STEPS_POSTER },
      taskRelated('/services/document-help'),
    ],
    faqs: faqPick('Are Partners approved?', 'When is the Partner paid?', 'How do I get help with a task?'),
  },
  {
    key: 'care', path: '/services/care-and-assistance', priority: '0.8', crumb: 'Care and assistance', cta: 'poster',
    service: 'Care and assistance',
    title: 'Care and assistance: everyday help, not medical | SevaGo',
    description: 'Ask a SevaGo Partner to accompany someone on a visit, help an elderly family member with errands or collect a report. Not medical care.',
    h1: 'Care and assistance',
    lead: ['An extra pair of hands for visits and everyday needs, for you or your family.'],
    sections: [
      { type: 'prose', h2: 'What people post', list: ['Accompany someone on a hospital or clinic visit', 'Keep an elderly family member company on an errand', 'Be an attendant for a few hours', 'Collect a report'] },
      { type: 'prose', h2: 'What it is not', paras: ['Partners are not nurses or doctors. SevaGo does not provide medical, nursing, childcare or emergency services. In an emergency, call 112 or an ambulance.'] },
      { type: 'prose', h2: 'Before you post', list: ['Say who the Partner will meet and what help is needed.', 'Keep health details to what is necessary for the task.', 'Make sure the person has agreed to the help.'] },
      { type: 'steps', h2: 'How it works', items: STEPS_POSTER },
      taskRelated('/services/care-and-assistance'),
    ],
    faqs: faqPick('Are Partners approved?', 'Will a Partner always be available?', 'How do I get help with a task?'),
  },
  {
    key: 'bengaluru', path: '/bengaluru', priority: '0.9', crumb: 'Bengaluru', cta: 'poster', city: { name: 'Bengaluru', region: 'Karnataka' },
    title: 'Errands and local help in Bengaluru | SevaGo',
    description: 'Post errands, pickups, queue and document tasks in Bengaluru on SevaGo. Approved Partners nearby can accept them. Android app on Google Play.',
    h1: 'Errands and local help in Bengaluru',
    lead: ['SevaGo is live in Bengaluru. Describe what you need, and an approved Partner nearby can take it on.', 'Whether someone can take your task depends on who is available near you when you post.'],
    sections: [
      { type: 'cards', h2: 'What you can get done', items: TASKS, after: MORE_TASKS },
      { type: 'steps', h2: 'How it works', items: STEPS_POSTER, more: { href: '/how-it-works', t: 'See how it works' } },
    ],
    faqs: faqPick('Will a Partner always be available?', 'Which language can I type my task in?', 'Is there an iPhone app?'),
  },
  {
    key: 'partner', path: '/partner', priority: '0.9', crumb: 'Become a Partner', cta: 'partner',
    partnerApp: true,
    title: 'Become a SevaGo Partner in Bengaluru or Coimbatore',
    description: 'Sign up in the SevaGo Partner app, get approved, then choose the task offers you want near you. Each offer shows what you earn before you accept.',
    h1: 'Become a SevaGo Partner',
    lead: ['Take on everyday tasks near you, on the days you choose. This is task by task work as an independent Partner, not a job with a salary.'],
    sections: [
      { type: 'steps', h2: 'How to start', items: [
        { t: 'Install SevaGo Partner', d: 'The Partner app is for Android.' },
        { t: 'Sign up', d: 'Use your mobile number and add the details and ID documents the app asks for.' },
        { t: 'Wait for approval', d: 'SevaGo reviews your application before you can receive tasks.' },
        { t: 'Go online', d: 'Set where you work and what you can do.' },
        { t: 'Choose offers', d: 'Each offer shows what you earn, the distance and the time. Accept it or decline it.' },
        { t: 'Do the task', d: 'Enter the Poster’s start code, finish the work and mark it complete, with a photo where asked.' },
      ] },
      { type: 'screens', h2: 'The Partner app', note: SCREENS_NOTE, items: PARTNER_SCREENS },
      { type: 'prose', h2: 'Good to know', list: [
        'You must be at least 18 and live in India.',
        'SevaGo does not promise any amount of work or earnings.',
        'Money for a task is added to your balance after the Poster approves the work. Withdrawals follow the rules shown in the app.',
        'You are responsible for your own taxes, permits and insurance. See [Terms: Partners](/terms#partners).',
      ] },
    ],
  },
  {
    key: 'faq', path: '/faq', priority: '0.7', crumb: 'FAQ',
    title: 'SevaGo FAQ: cities, AI, payment, safety',
    description: 'Answers about SevaGo: where it is live, how the AI helps you post, when you pay, when the Partner is paid, cancellations, safety and support.',
    h1: 'Frequently asked questions',
    lead: ['Short answers about posting tasks, payment and safety.'],
    sections: [],
    faqs: FAQ,
  },
  {
    key: 'contact', path: '/contact', priority: '0.6', crumb: 'Contact and support',
    title: 'Contact and support | SevaGo',
    description: 'How to reach SevaGo: in-app task help, email, safety reports, the Grievance Officer and company details.',
    h1: 'Contact and support',
    lead: ['The quickest way to get help with a task is from the task itself, in the app.'],
    sections: [
      { type: 'prose', h2: 'Get help', list: [
        '**In the app:** open the task and use “Get help with this task”.',
        '**Email:** [team@sevago.co.in](mailto:team@sevago.co.in).',
        '**Safety:** in an emergency call the police or 112 first, then report it in the app or by email.',
      ] },
      { type: 'prose', h2: 'Grievance Officer', paras: ['Grievance Officer, SevaGo Technologies Private Limited, Survey No. 688/1A1A2C, Kurichi Village, Eachanari, Coimbatore South, Coimbatore 641021, Tamil Nadu. Email [team@sevago.co.in](mailto:team@sevago.co.in). See [Terms: Grievance Officer](/terms#grievance).'] },
      { type: 'prose', h2: 'Follow SevaGo', paras: ['[Instagram](https://www.instagram.com/sevago.india/) · [LinkedIn](https://www.linkedin.com/company/sevagoindia/)'] },
      { type: 'prose', h2: 'Company', paras: ['SevaGo Technologies Private Limited, CIN U63112TZ2026PTC040779.'] },
    ],
  },
  {
    key: 'careers', path: '/careers', priority: '0.5', crumb: 'Careers',
    title: 'Careers and internships at SevaGo',
    description: 'Eight week hybrid internships at SevaGo in design, backend engineering and Flutter, with an on-site option in Coimbatore. Apply online.',
    h1: 'Build with SevaGo',
    lead: ['An 8-week hybrid internship with an on-site option in Coimbatore. Work on real products with a growing startup.'],
    sections: [
      { type: 'prose', h2: 'Why intern at SevaGo', list: [
        '8-week hands-on experience',
        'Hybrid work, with an on-site option in Coimbatore',
        'Stipend up to ₹4,000 based on performance',
        'Internship certificate on completion',
        'Letter of recommendation based on performance',
        'Possible future roles at SevaGo',
      ] },
      { type: 'cards', h2: 'Open roles', items: [
        { href: 'https://docs.google.com/forms/d/e/1FAIpQLScNp8V-my-vZ6hMyUzBqAqdoJlfwuCDh2plqgI4PQnrZHjezg/viewform?usp=dialog', t: 'UI/UX Product Design Intern', d: 'From wireframes to polished screens, with the product team. Apply on Google Forms.' },
        { href: 'https://docs.google.com/forms/d/e/1FAIpQLSdScHh4l4Se2nOIWW0ugvMS1e5eOyp7_bKUe96g2By17TiKRQ/viewform', t: 'Backend Engineer Intern', d: 'Build and scale the systems behind the marketplace. Apply on Google Forms.' },
        { href: 'https://docs.google.com/forms/d/e/1FAIpQLSetHAyf69CmZ7TsrmmdyzimOyIFpPCuGtM6xYQnMxbNBBFuqg/viewform?usp=dialog', t: 'Flutter Developer Intern', d: 'Work on the SevaGo apps. Apply on Google Forms.' },
      ] },
      { type: 'cards', h2: 'Campus ambassadors', items: [
        { href: 'https://docs.google.com/forms/d/e/1FAIpQLSeUezsoe2pWDwhtkHw0l-sS51xdUihVnZdQb0ZIcfgXJZZ6JA/viewform?usp=dialog', t: 'Student ambassador programme', d: 'Introduce SevaGo at your college. Apply on Google Forms.' },
      ] },
      { type: 'prose', h2: 'About', paras: ['Incubated by AIC RAISE. Write to [team@sevago.co.in](mailto:team@sevago.co.in) with questions.'] },
    ],
  },
];

const ui = {
  lang: 'en-IN', hreflang: 'en', locale: 'en_IN',
  skip: 'Skip to content', menu: 'Menu', home: 'Home', breadcrumb: 'Breadcrumb', mainNav: 'Main',
  nav: [['/how-it-works', 'How it works'], ['/ai-assisted-posting', 'AI posting'], ['/safety', 'Safety'], ['/partner', 'Partners'], ['/faq', 'FAQ']],
  badgeAlt: 'Get it on Google Play', badge: '/assets/badges/google-play-en.png',
  posterApp: 'SevaGo app, for Posters', partnerApp: 'SevaGo Partner app, for Partners',
  iosWait: 'iPhone: join the waitlist',
  live: 'Live in Bengaluru and Coimbatore.',
  ctaPoster: { h: 'Get SevaGo', p: 'Post your first task from the Android app.' },
  ctaPartner: { h: 'Get SevaGo Partner', p: 'Sign up in the Android app.' },
  faqH: 'Questions and answers',
  screensScroll: 'App screens, scroll sideways to see more',
  footer: {
    product: 'SevaGo', tasks: 'Tasks', cities: 'Cities', company: 'Company', legal: 'Legal',
    careers: 'Careers', contact: 'Contact and support', privacy: 'Privacy Policy', terms: 'Terms of Service', refunds: 'Refunds',
    partner: 'Become a Partner', trademark: 'Google Play and the Google Play logo are trademarks of Google LLC.',
    languages: 'Language',
  },
  updated: 'Last updated',
};

module.exports = { ui, pages, TASKS, FAQ, STEPS_POSTER };
