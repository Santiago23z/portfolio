import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    title: 'Santiago Zapata, full stack developer',
    description: 'Full stack developer building web and mobile products where money moves: payments, memberships and sales. Available for freelance projects and remote roles.',
    rondaTitle: 'Ronda case study, Santiago Zapata',
    rondaDescription: 'How Ronda lets a group split a bar tab from their phones without ever charging twice.',
  },
  nav: {
    home: 'Santiago Zapata', languages: { en: 'English', es: 'Español' }, languageLabel: 'Language',
    sections: { projects: 'Projects', experience: 'Experience', process: 'How I work', contact: 'Contact' },
    cta: "Let's talk", openMenu: 'Open menu', closeMenu: 'Close menu', menuLabel: 'Menu',
    social: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email' },
    cv: 'Download CV', available: 'Available for work',
    theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  },
  hero: {
    title: 'Full stack developer. I build web and mobile products where money moves.',
    lead: 'Based in Medellín, Colombia. Available for freelance projects and remote roles.',
    email: 'Email me',
  },
  experience: {
    title: 'Experience',
    items: [
      {
        org: 'Sharpods', role: 'Full stack developer', period: 'May 2023 – now',
        body: 'React and TypeScript web, Flutter mobile app and Telegram bots that automate memberships for a community of {count} users.',
        countTo: 63000,
      },
      {
        org: 'K-Labs', role: 'Co-founder & full stack developer', period: '2025 – now',
        body: 'Studio building web and mobile apps for clients: TouchUp, Obsesión, Deal Custody and Colombia Invierte.',
      },
      {
        org: 'Freelance', role: 'Full stack developer', period: '2026',
        body: 'Dermafeet: inventory and sales system for a company in Mexico.',
      },
      { org: 'Holberton School', role: 'Software engineering', period: '2022', body: '' },
    ],
  },
  ronda: {
    title: 'Ronda',
    summary: 'Friends at a bar order from their phones into one shared cart, and each person pays their part. The kitchen only cooks what is paid.',
    problem: 'The hard part: Nequi and PSE payments are instant and cannot be reversed. If two people pay for the same beer in the same second, one of them cannot get that money back. Ronda makes that impossible by design.',
    cta: 'Read the case study',
    alts: {
      join: 'Ronda on a phone: joining a table with a nickname',
      menu: 'Ronda on a phone: the shared menu and cart',
      pay: 'Ronda on a phone: paying your part of the round',
      kitchen: 'Ronda kitchen screen with paid and unpaid rounds',
    },
  },
  projects: {
    title: 'Projects',
    intro: 'Products I built where money moves. Pick a project to see what I did.',
    filters: { all: 'All', payments: 'Payments', creators: 'Creators & memberships', blockchain: 'Blockchain' },
    filtersLabel: 'Filter projects',
    count: '{n} projects',
    featured: { cta: 'Read the case study' },
    dialog: { role: 'My role', stack: 'Stack', visit: 'Visit site', close: 'Close', desktop: 'Desktop', mobile: 'Mobile', shotsLabel: 'Screenshot view' },
    items: {
      ronda: { name: 'Ronda', summary: 'Shared ordering and payments for bar tables.', detail: 'Friends at a bar order from their phones into one shared cart, and each person pays their part. The kitchen only cooks what is paid.', role: 'Solo project: product, backend, web app and tests.', stack: 'Supabase (PostgreSQL), Node.js, Wompi, PWA, Playwright' },
      touchup: { name: 'TouchUp', summary: 'A marketplace where creators work with sales agents.', detail: 'Content creators work with independent sales agents: memberships, product sales, gift cards (also paid in crypto), commissions, payouts and VAT receipts.', role: 'Full stack developer at K-Labs: the Angular and Ionic app and the API.', stack: 'Angular, Ionic, Node.js, WebSockets', alt: 'TouchUp landing page' },
      dealcustody: { name: 'Deal Custody', summary: 'Escrow payments for international trade.', detail: "The importer's payment sits in a smart contract and is released to the exporter once the goods arrive, with dispute handling built in.", role: 'Full stack developer at K-Labs: smart contracts, React frontend and Node backend.', stack: 'Solidity (EVM, multichain), React, Thirdweb, Node.js, MongoDB', alt: 'Deal Custody landing page' },
      obsesion: { name: 'Obsesión', summary: 'An AI marketplace to sell anything.', detail: 'Seller catalogs, paid video calls, bookings, a wallet with top-ups and subscriptions.', role: 'Full stack developer at K-Labs: React dashboard and NestJS backend.', stack: 'React, TypeScript, NestJS, PostgreSQL, TypeORM, Stripe, LiveKit' },
      invierte: { name: 'Colombia Invierte', summary: 'Group savings, tokenized on Celo.', detail: "Colombia's natilleras (community savings groups) turned into a tokenized platform on the Celo network.", role: 'Full stack developer at K-Labs: smart contract integration, NestJS backend, admin panel and Flutter app.', stack: 'Celo, thirdweb, viem, ethers.js, React, Ionic, NestJS, PostgreSQL, Flutter', alt: 'Colombia Invierte mobile onboarding' },
      sharpods: { name: 'Sharpods', summary: 'Memberships for a community of 63,000 users.', detail: 'Web modules in React, the Flutter mobile app, and the Telegram bots that automate memberships and premium access.', role: 'Full stack developer, 2023 to now.', stack: 'React, TypeScript, Flutter, Node.js, MongoDB, GitHub Actions' },
      dermafeet: { name: 'Dermafeet', summary: 'Inventory and sales for a company in Mexico.', detail: 'Built from scratch: stock, sales, user accounts and end-to-end tests.', role: 'Freelance, 2026.', stack: 'Next.js, TypeScript, PostgreSQL, Playwright, Docker' },
      creators: { name: 'Creator subscription platform', summary: 'Paid memberships for content creators.', detail: 'A subscription social platform: posts, chat, memberships, payments, identity verification and moderation.', role: 'Full stack developer at K-Labs: Angular and Capacitor app and backend.', stack: 'Angular, Capacitor, Node.js' },
    },
  },
  process: {
    title: 'How I work',
    steps: [
      { title: 'Specify', body: 'We agree in writing on what the product does before any code is written.' },
      { title: 'Build with tests', body: 'Every feature ships with automated tests, so what works today keeps working.' },
      { title: 'Review', body: 'Each change is reviewed before it reaches you. I use AI tools to move faster, never to skip checks.' },
      { title: 'Ship', body: 'I deploy and hand over everything: code, access and documentation.' },
    ],
  },
  stack: {
    title: 'Tools I use',
    groups: [
      { name: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'Angular', 'Ionic', 'Tailwind CSS'] },
      { name: 'Mobile', items: ['Flutter with Riverpod', 'Capacitor'] },
      { name: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'REST', 'WebSockets'] },
      { name: 'Data', items: ['PostgreSQL', 'MongoDB', 'Prisma', 'Drizzle', 'Supabase'] },
      { name: 'Quality', items: ['Vitest', 'Cypress', 'Playwright', 'GitHub Actions'] },
    ],
  },
  contact: {
    title: 'Tell me about your project or open role',
    body: 'Write to me with what you are building and when you need it.',
    emailLabel: 'santizapataalvares@gmail.com',
    whatsappLabel: 'WhatsApp +57 304 454 3485',
    whatsappText: 'Hi Santiago, I saw your portfolio and I would like to talk about a project.',
  },
  caseStudy: {
    back: 'Back to home',
    title: 'Ronda: splitting a bar tab without charging twice',
    lead: 'A web app for bars where a group orders and pays from their own phones.',
    sections: [
      {
        title: 'The problem',
        paragraphs: [
          'At a bar, a group orders round after round, and nobody wants to wait for one person to pay for everyone. With Ronda, each person scans a QR code, orders from their phone into a shared cart and pays their own part. The kitchen gets the round once it is paid.',
        ],
      },
      {
        title: 'Why it is hard',
        paragraphs: [
          'Payments go through Nequi and PSE via Wompi. They are instant: once the money moves, it does not come back on its own. So charging too much cannot be fixed later. It has to be impossible.',
          'Several people pay at the same time, from different phones, over unreliable connections. Payment confirmations can arrive late, twice or out of order.',
        ],
      },
      {
        title: 'How it works',
        paragraphs: [
          'Before paying, a person reserves an exact fraction of each item for five minutes. Two people can never reserve the same fraction, so the bill can never be overpaid.',
          'The kitchen receives each round exactly once, through a queue that keeps retrying until it is delivered.',
          'Each payment confirmation is recorded once, even if it arrives twice. A late payment is never lost: it becomes credit for the table and staff are alerted.',
        ],
      },
      {
        title: 'How it was verified',
        paragraphs: [
          'Built in 13 verified phases with 147+ automated checks, including tests that send simultaneous payments to the database and tests that use the app in a real browser.',
        ],
      },
    ],
    stack: 'Supabase (PostgreSQL), Node.js, Wompi, progressive web app, Playwright',
    repo: 'See the code on GitHub',
  },
  footer: { rights: 'Santiago Zapata' },
}
