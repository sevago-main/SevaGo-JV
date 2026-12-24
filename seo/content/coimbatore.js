'use strict';
/** Coimbatore hub, task and neighbourhood pages. The URLs are unchanged from the earlier site. */

const { TASKS, FAQ, STEPS_POSTER } = require('./en');

const HUB = { href: '/coimbatore', name: 'Coimbatore' };
const CITY = { name: 'Coimbatore', region: 'Tamil Nadu' };
const AVAIL = 'SevaGo is live in Coimbatore. Whether someone can take your task depends on who is available near you when you post.';

const faqPick = (...qs) => qs.map((q) => {
  const f = FAQ.find((x) => x.q === q);
  if (!f) throw new Error('unknown FAQ: ' + q);
  return f;
});

const SUBPAGES = [
  { href: '/coimbatore/errand-services', t: 'Errand services', d: 'Pickups, drop-offs and small purchases.' },
  { href: '/coimbatore/queue-standing-services', t: 'Queue standing', d: 'Someone to wait in line or hold your place.' },
  { href: '/coimbatore/document-pickup-delivery', t: 'Document pickup', d: 'Collect and deliver papers.' },
  { href: '/coimbatore/personal-assistance', t: 'Personal assistance', d: 'Everyday help, one task at a time.' },
  { href: '/coimbatore/odd-jobs', t: 'Odd jobs', d: 'Small practical tasks.' },
  { href: '/coimbatore/part-time-jobs', t: 'Task-based earning', d: 'Take on tasks as a Partner.' },
  { href: '/coimbatore/saravanampatti', t: 'Saravanampatti', d: 'Local help from the north of the city.' },
  { href: '/coimbatore/rs-puram', t: 'RS Puram', d: 'Local help around a busy shopping area.' },
  { href: '/coimbatore/peelamedu', t: 'Peelamedu', d: 'Local help along Avinashi Road.' },
];

const bySlug = (slug) => SUBPAGES.find((p) => p.href.endsWith('/' + slug));
const related = (...slugs) => ({ type: 'cards', h2: 'More in Coimbatore', items: slugs.map(bySlug) });
const how = { type: 'steps', h2: 'How it works', items: STEPS_POSTER };

const hub = {
  key: 'coimbatore', path: '/coimbatore', priority: '0.9', crumb: 'Coimbatore', cta: 'poster', city: CITY,
  title: 'SevaGo in Coimbatore: errands, queue help and local tasks',
  description: 'Post errands, pickups, queue and document tasks in Coimbatore on SevaGo. Approved Partners nearby can accept them. Android app on Google Play.',
  h1: 'Errands and local help in Coimbatore',
  lead: ['Describe what you need, and an approved Partner nearby can take it on.', AVAIL],
  sections: [
    { type: 'cards', h2: 'What you can get done', items: TASKS },
    how,
    { type: 'cards', h2: 'Coimbatore pages', items: SUBPAGES },
  ],
  faqs: faqPick('Will a Partner always be available?', 'Which language can I type my task in?', 'Is there an iPhone app?'),
};

const sub = (slug, data) => Object.assign({ key: 'cbe-' + slug, path: '/coimbatore/' + slug, priority: '0.6', parent: HUB, cta: 'poster' }, data);

const pages = [
  hub,
  sub('errand-services', {
    crumb: 'Errand services', service: 'Errand services',
    title: 'Errand services in Coimbatore: pickups and drop-offs | SevaGo',
    description: 'Post an errand in Coimbatore on SevaGo: parcel pickup and drop, groceries, medicines from licensed pharmacies and other small jobs.',
    h1: 'Errand services in Coimbatore',
    lead: ['Hand off the small trips: collecting, dropping and buying.', AVAIL],
    sections: [
      { type: 'prose', h2: 'Errands people post', list: ['Collect or send a parcel', 'Buy groceries from a shop', 'Pick up medicines from a licensed pharmacy', 'Return or exchange an item'] },
      { type: 'prose', h2: 'Good to know', list: ['You pay for items separately, against the shop bill.', 'Partners cannot drive or move your vehicle.', 'See [pickup and drop](/services/pickup-and-drop) for more.'] },
      how, related('queue-standing-services', 'document-pickup-delivery', 'personal-assistance'),
    ],
    faqs: faqPick('Will a Partner always be available?', 'What is the start code?'),
  }),
  sub('queue-standing-services', {
    crumb: 'Queue standing', service: 'Queue standing',
    title: 'Queue standing in Coimbatore | SevaGo',
    description: 'Ask a SevaGo Partner in Coimbatore to wait in a queue or hold your place. Check the place allows it, then post the task in the app.',
    h1: 'Queue standing in Coimbatore',
    lead: ['A Partner can wait in line or hold a spot while you get on with your day.', AVAIL],
    sections: [
      { type: 'prose', h2: 'Before you post', list: ['Check that the place lets someone else wait for you.', 'Say where to stand, the time window and what to do at the front.', 'See [queue standing](/services/queue-standing) for more.'] },
      how, related('errand-services', 'document-pickup-delivery', 'personal-assistance'),
    ],
    faqs: faqPick('Will a Partner always be available?', 'Can I call my Partner?'),
  }),
  sub('document-pickup-delivery', {
    crumb: 'Document pickup', service: 'Document pickup and delivery',
    title: 'Document pickup and delivery in Coimbatore | SevaGo',
    description: 'Need papers collected and delivered in Coimbatore? Post the task on SevaGo and an approved Partner nearby can accept it.',
    h1: 'Document pickup and delivery in Coimbatore',
    lead: ['Papers collected from one place and delivered to another.', AVAIL],
    sections: [
      { type: 'prose', h2: 'Tips for sensitive paperwork', list: ['Share only what the Partner needs for the task.', 'Seal papers in an envelope where you can.', 'Never share a one-time code or a password.', 'Check what was delivered before you approve.'] },
      how, related('errand-services', 'queue-standing-services', 'personal-assistance'),
    ],
    faqs: faqPick('Are Partners approved?', 'When is the Partner paid?'),
  }),
  sub('personal-assistance', {
    crumb: 'Personal assistance', service: 'Personal assistance',
    title: 'Personal assistance in Coimbatore: everyday task help | SevaGo',
    description: 'Get day to day help in Coimbatore: visits, follow-ups, pickups and routine tasks, posted one task at a time on SevaGo.',
    h1: 'Personal assistance in Coimbatore',
    lead: ['Help with one task at a time, with no retainer and no long-term commitment.', AVAIL],
    sections: [
      { type: 'prose', h2: 'Everyday help people ask for', list: ['Visits and follow-ups', 'Being present for a delivery', 'Company for an appointment', 'Practical jobs on a busy day'] },
      { type: 'prose', h2: 'What it is not', paras: ['SevaGo does not provide medical, nursing, childcare or emergency services. See [care and assistance](/services/care-and-assistance).'] },
      how, related('errand-services', 'queue-standing-services', 'odd-jobs'),
    ],
    faqs: faqPick('Are Partners approved?', 'Will a Partner always be available?'),
  }),
  sub('odd-jobs', {
    crumb: 'Odd jobs', service: 'Odd jobs and small tasks',
    title: 'Odd jobs in Coimbatore: post or do small tasks | SevaGo',
    description: 'Have a small task that needs a person in Coimbatore? Post it on SevaGo, or sign up as a Partner and choose the task offers you want.',
    h1: 'Odd jobs in Coimbatore',
    lead: ['The small, practical tasks that do not fit a neat category.', AVAIL],
    sections: [
      { type: 'prose', h2: 'If you need a job done', paras: ['Describe the task, add the place and time, check the price and pay. An approved Partner nearby can accept it. Tasks must be lawful and safe. See [Terms: conduct](/terms#conduct).'] },
      { type: 'prose', h2: 'If you want to take on tasks', paras: ['Partners choose the offers they want. There are no listed salaries or fixed hours. See [Become a Partner](/partner).'] },
      how, related('part-time-jobs', 'errand-services', 'personal-assistance'),
    ],
    faqs: faqPick('What is SevaGo?', 'Which cities is SevaGo in?'),
  }),
  sub('part-time-jobs', {
    crumb: 'Task-based earning', service: 'Task-based work for local Partners', cta: 'partner',
    title: 'Task-based work in Coimbatore: SevaGo Partner | SevaGo',
    description: 'Sign up as a SevaGo Partner in Coimbatore, get approved and choose the task offers you want. Task by task work, not a salaried job.',
    h1: 'Task-based work in Coimbatore',
    lead: ['SevaGo Partner lets you take on everyday tasks near you, one at a time.', 'This is not a salaried job or a list of vacancies, and SevaGo does not promise any amount of work or earnings.'],
    sections: [
      { type: 'prose', h2: 'How it goes', list: ['Sign up in the SevaGo Partner app and add the details it asks for.', 'Wait for SevaGo to approve you.', 'Go online and look at each offer. It shows what you earn before you accept.', 'Do the task and mark it complete.'] },
      { type: 'prose', h2: 'Good to know', list: ['The Partner app is for Android.', 'You must be at least 18.', 'You are responsible for your own taxes, permits and insurance. See [Terms: Partners](/terms#partners).'] },
      related('odd-jobs', 'errand-services', 'personal-assistance'),
    ],
    faqs: faqPick('When is the Partner paid?', 'Which cities is SevaGo in?'),
  }),
  sub('saravanampatti', {
    crumb: 'Saravanampatti', service: 'Errands and local help', area: 'Saravanampatti',
    title: 'Errands and local help in Saravanampatti, Coimbatore | SevaGo',
    description: 'Post errands, pickups and queue help from Saravanampatti, Coimbatore. Approved Partners nearby can accept your task on SevaGo.',
    h1: 'Errands and local help in Saravanampatti',
    lead: ['Saravanampatti is a busy northern suburb on Sathy Road, with IT offices and many working professionals and students nearby.', AVAIL],
    sections: [
      { type: 'prose', h2: 'Tasks that suit a busy commuter area', list: ['Parcel pickups while you are at work', 'Collecting items and bringing them to your door', 'Being present for a delivery or a visit'] },
      { type: 'prose', h2: 'Posting from Saravanampatti', list: ['Add a clear landmark and the time window.', 'Say if the task is on your way to or from the office.', 'Agree timing in the in-app chat.'] },
      how, related('errand-services', 'document-pickup-delivery', 'part-time-jobs'),
    ],
    faqs: faqPick('Will a Partner always be available?', 'When do I pay?'),
  }),
  sub('rs-puram', {
    crumb: 'RS Puram', service: 'Errands and local help', area: 'RS Puram',
    title: 'Errands and local help in RS Puram, Coimbatore | SevaGo',
    description: 'Post pickups, errands and queue help in RS Puram, Coimbatore. Approved Partners nearby can accept your task on SevaGo.',
    h1: 'Errands and local help in RS Puram',
    lead: ['RS Puram is a central residential and shopping neighbourhood around DB Road, where small errands come up often.', AVAIL],
    sections: [
      { type: 'prose', h2: 'Common tasks around a shopping area', list: ['Shopping pickups and small purchases', 'Parcel drop-offs to other parts of the city', 'Document collection and delivery'] },
      { type: 'prose', h2: 'Tips for a clear task', list: ['Name the shop, building or landmark and the easiest entrance.', 'Describe the item and how to handle it.'] },
      how, related('errand-services', 'queue-standing-services', 'part-time-jobs'),
    ],
    faqs: faqPick('Will a Partner always be available?', 'Can I cancel and get a refund?'),
  }),
  sub('peelamedu', {
    crumb: 'Peelamedu', service: 'Errands and local help', area: 'Peelamedu',
    title: 'Errands and local help in Peelamedu, Coimbatore | SevaGo',
    description: 'Post errands, pickups and queue help in Peelamedu, Coimbatore. Approved Partners nearby can accept your task on SevaGo.',
    h1: 'Errands and local help in Peelamedu',
    lead: ['Peelamedu runs along Avinashi Road, close to PSG College of Technology and the airport.', AVAIL],
    sections: [
      { type: 'prose', h2: 'Tasks people need here', list: ['Pickups and drop-offs across the Avinashi Road side of the city', 'Collecting documents and delivering parcels', 'Waiting in line or being present for a visit'] },
      { type: 'prose', h2: 'Posting from Peelamedu', list: ['Add the building and a landmark.', 'Give a realistic time window.', 'Say anything the Partner needs to carry.'] },
      how, related('errand-services', 'odd-jobs', 'personal-assistance'),
    ],
    faqs: faqPick('Will a Partner always be available?', 'What is the start code?'),
  }),
];

module.exports = { pages };
