export const GITHUB = 'https://github.com/dhairya-jain-7971';
export const email = 'dhairyajain7971@gmail.com';
export const resume = 'Dhairya-Jain-Resume.pdf';

export const socials = [
  { key: 'gh', label: 'GitHub', handle: 'dhairya-jain-7971', href: GITHUB },
  { key: 'li', label: 'LinkedIn', handle: 'in/dhairya-jain', href: 'https://www.linkedin.com/in/dhairya-jain-80b278312/' },
  { key: 'lc', label: 'LeetCode', handle: 'dhairya_jain_7971', href: 'https://leetcode.com/u/dhairya_jain_7971/' },
  { key: 'ig', label: 'Instagram', handle: '@dhairya_jn_07', href: 'https://www.instagram.com/dhairya_jn_07/' },
];

export const about = {
  quote: 'I like problems where the interesting part is the edge case.',
  text: 'Third-year CS student with hands-on experience building end-to-end web apps and ML systems: offline-first apps, multi-language voice input, secure backends, and agent systems with real guardrails.',
  facts: [
    { k: 'Studying', v: 'BTech CSE, Walchand Institute of Technology, Solapur' },
    { k: 'CGPA', v: '9.24', accent: true },
    { k: 'Looking for', v: 'SWE and ML internships' },
    { k: 'Speaks', v: 'English, Hindi' },
    { k: 'Also', v: 'Discord and YouTube community management' },
  ],
  // each line restates something the projects below actually do
  pillars: [
    { k: 'Reliability', v: 'Offline-first sync, idempotent payments, signed webhooks and tamper-evident audit logs.' },
    { k: 'Intelligence', v: 'Speech-to-text and LLM agents, kept behind deterministic rules that a model cannot talk past.' },
    { k: 'Engineering', v: 'End to end: React, Node, FastAPI, MongoDB and SQLite, containerised with Docker and tested with Vitest.' },
  ],
};

export const skills = [
  { k: 'Languages', items: ['Python', 'Java', 'JavaScript', 'SQL'] },
  { k: 'Frontend', items: ['React', 'HTML5', 'CSS', 'PWA', 'Figma'] },
  { k: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'Webhooks', 'Signed sessions'] },
  { k: 'Databases & infra', items: ['MongoDB', 'SQLite', 'IndexedDB', 'Docker', 'Render', 'Vercel'] },
  { k: 'AI / ML', items: ['Machine learning', 'LlamaIndex', 'LLM agents', 'Speech-to-text'], note: 'ML certification, Apna College' },
  { k: 'Tools', items: ['Git', 'GitHub', 'Vitest', 'Razorpay'] },
];
export const fundamentals = ['DSA', 'OOP', 'DBMS', 'Operating systems', 'Computer networks'];

export const projects = [
  {
    id: 'asha', title: 'Asha Awaaz', category: 'Voice-first health PWA',
    href: `${GITHUB}/asha-awaaz`, demo: 'https://asha-awaaz-seven.vercel.app',
    problem: 'ASHA health workers in rural India keep pregnancy and newborn records. Asha Awaaz lets them speak a visit in Hindi, Marathi or English; it pulls out the name, month, BP and symptoms, reads them back, and saves only after a spoken “haan”.',
    built: [
      'Voice input through Gnani speech-to-text with a browser fallback',
      'Offline-first PWA: IndexedDB write queue with last-write-wins sync',
      'Node and MongoDB backend with scrypt-hashed PINs, signed sessions and an ANM supervisor dashboard',
      'Containerised with Docker Compose, deployed on Render and Vercel, covered by Vitest tests',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'IndexedDB', 'Docker', 'Vitest'],
  },
  {
    id: 'pay', title: 'Pay-pipeline', category: 'Agentic commerce with a policy diode',
    href: `${GITHUB}/pay-pipeline`, demo: null,
    problem: 'An AI buyer agent can browse, build a cart and check out, but it is never trusted with the money. A rule-based policy layer, independent of any model, decides whether a payment on Razorpay test rails is allowed.',
    built: [
      'LlamaIndex, FastAPI and SQLite on Razorpay test-mode APIs, end to end',
      'Untrusted LLM orchestrator isolated from a deterministic policy engine: spend limits, idempotency, human-approval gates',
      'Payment state verified through signed webhooks and API reconciliation',
      'Every action recorded in an HMAC-signed, hash-chained audit trail',
    ],
    stack: ['Python', 'FastAPI', 'LlamaIndex', 'SQLite', 'Razorpay'],
  },
];

export const reasons = [
  { title: 'Software Engineering', text: 'SWE internships, backend systems and full-stack engineering.', subject: 'SWE internship' },
  { title: 'AI / ML Engineering', text: 'Applied AI, intelligent products and agent-based systems.', subject: 'AI / ML role' },
  { title: 'Building Together', text: 'Hackathons, open-source contributions and interesting side projects.', subject: 'Building something together' },
];

export const achievements = [
  { title: 'Smart India Hackathon', detail: 'Institute-level qualification, two editions' },
  { title: 'Scaler × Wispr Flow', detail: 'Finalist' },
];
export const awayLine = 'Away from the keyboard: football, Clash of Clans, and music while I code.';
