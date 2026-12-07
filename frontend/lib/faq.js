// Questions clients ask before hiring — shown on the home page and published as
// FAQPage structured data, so search engines and AI assistants can quote the answers.
// Prices and timelines come from lib/brief.js, so they always match the planner.

import { BRIEF, formatRupees } from './brief';
import { SITE } from './site';

const type = (id) => BRIEF.types.find((t) => t.id === id);
const price = (id) => `${formatRupees(type(id).price[0])}–${formatRupees(type(id).price[1])}`;
const weeks = (id) => `${type(id).weeks[0]}–${type(id).weeks[1]} weeks`;

export const FAQS = [
  {
    question: 'How much does a website cost?',
    answer: `A business website, portfolio or landing page usually costs ${price('website')} and takes ${weeks('website')}. An online store with cart and payments is around ${price('store')}, a custom web app or dashboard ${price('webapp')}, and a Flutter mobile app ${price('mobile')}. The project planner gives you a rough price for your exact needs in about a minute.`,
    link: { href: '/start', label: 'Get an estimate' },
  },
  {
    question: 'How long does it take to build a website or app?',
    answer: `Most business websites go live in ${weeks('website')}. Online stores take ${weeks('store')}, web apps ${weeks('webapp')} and mobile apps ${weeks('mobile')}, depending on the features. You get a clear scope and timeline before any code is written, and regular progress updates while I build.`,
  },
  {
    question: 'What technologies do you use?',
    answer:
      'Next.js and React for the front end, Node.js and Express for APIs and back ends, MySQL for data, and Flutter for cross-platform mobile apps. Your website and your app can share one backend, so content stays in sync on every screen.',
    link: { href: '/skills', label: 'See the full stack' },
  },
  {
    question: 'Can I update the website content myself?',
    answer:
      "Yes. I can add an admin panel where you edit text, images, products or blog posts yourself — no code needed. I walk you through it at launch so you're comfortable using it.",
  },
  {
    question: 'Do you build Android and iOS apps?',
    answer:
      'Yes. I build cross-platform mobile apps in Flutter. Android is the usual starting point, and the same code can ship to iOS. The app can use the same backend as your website.',
  },
  {
    question: 'Do you only work with clients in Mumbai?',
    answer: `No. I'm based in ${SITE.location} and work remotely with clients anywhere, over WhatsApp, email, calls and video meetings.`,
  },
  {
    question: 'What happens after launch?',
    answer:
      'I deploy the site or app, walk you through the admin panel, and stay available for fixes, updates and new features as your business grows.',
  },
  {
    question: 'How do I hire you?',
    answer: `Plan your project on the "Start a project" page to see a rough price, or message me on WhatsApp at ${SITE.phone} or email ${SITE.email}. I usually reply within a day.`,
    link: { href: '/contact', label: 'Get in touch' },
  },
];
