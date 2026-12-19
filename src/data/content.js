export const GITHUB = 'https://github.com/dhairya-jain-7971';
export const email = 'dhairyajain7971@gmail.com';
export const resume = 'Dhairya-Jain-Resume.pdf';

export const socials = [
  { key: 'gh', label: 'GitHub', href: GITHUB },
  { key: 'li', label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhairya-jain-80b278312/' },
  { key: 'lc', label: 'LeetCode', href: 'https://leetcode.com/u/dhairya_jain_7971/' },
  { key: 'ig', label: 'Instagram', href: 'https://www.instagram.com/dhairya_jn_07/' },
];

export const about = {
  quote: 'I like problems where the interesting part is the edge case.',
  text: 'Third-year CS student with hands-on experience building end-to-end web apps and ML systems: offline-first apps, multi-language voice input, secure backends, and agent systems with real guardrails. I also run Discord and YouTube communities.',
  facts: [
    { k: 'Studying', v: 'BTech CSE, Walchand Institute of Technology, Solapur' },
    { k: 'CGPA', v: '9.24', accent: true },
    { k: 'Looking for', v: 'SWE and ML internships' },
    { k: 'Speaks', v: 'English, Hindi' },
  ],
};

export const skills = [
  { k: 'Languages', v: 'Python, Java, JavaScript, SQL' },
  { k: 'Web', v: 'React, Node.js, Express.js, HTML & CSS, PWA, IndexedDB, Figma' },
  { k: 'Data & services', v: 'MongoDB, SQLite, FastAPI' },
  { k: 'AI-ML', v: 'LlamaIndex, LLM agents, speech-to-text, machine learning (Apna College certification)' },
  { k: 'Security & payments', v: 'HMAC-signed audit trails, scrypt and signed sessions, webhooks, Razorpay APIs' },
  { k: 'Tooling', v: 'Git, GitHub, Docker Compose, Vitest, Render, Vercel' },
  { k: 'Fundamentals', v: 'DSA, OOP, DBMS, OS, computer networks' },
];

// `image` is optional: put a screenshot in /public/projects and set image: 'projects/name.png'.
// When set, a "Screenshot" tab appears on that project's panel. `demo` is optional too.
export const projects = [
  {
    id: 'asha', title: 'Asha Awaaz', href: `${GITHUB}/asha-awaaz`, demo: null, image: null,
    blurb: 'An offline-first PWA for health workers. They log pregnancy and newborn visits by speaking, in Hindi, Marathi or English.',
    built: [
      'Voice input through Gnani speech-to-text with a browser fallback',
      'IndexedDB sync with a write queue and last-write-wins conflict handling',
      'Node and MongoDB backend with scrypt-hashed PINs, signed sessions and a nurse dashboard',
      'Containerised with Docker Compose, deployed on Render and Vercel, covered by Vitest tests',
    ],
    stack: 'React, Node.js, MongoDB, IndexedDB, Docker, Vitest',
    spec: [
      'Offline-first PWA',
      'Hindi / Marathi / English voice input',
      'IndexedDB write queue',
      'Docker Compose / Render / Vercel',
    ],
  },
  {
    id: 'pay', title: 'Pay-pipeline', href: `${GITHUB}/pay-pipeline`, demo: null, image: null,
    blurb: 'A multi-agent commerce system where an AI buyer completes payment flows (Razorpay test mode) without being trusted with the money.',
    built: [
      'LlamaIndex, FastAPI and SQLite on Razorpay test-mode APIs, end to end',
      'The untrusted LLM orchestrator is isolated from a rule-based policy engine: spend limits, idempotency, human-approval gates',
      'Payment state verified through signed webhooks and API reconciliation',
      'Every action recorded in an HMAC-signed, hash-chained audit trail',
    ],
    stack: 'Python, FastAPI, LlamaIndex, SQLite, Razorpay',
    spec: [
      'Untrusted LLM orchestrator',
      'Rule-based policy engine',
      'Signed webhooks + reconciliation',
      'Hash-chained audit trail',
    ],
  },
];

export const achievements = [
  { title: 'Smart India Hackathon', detail: 'Institute level, two editions' },
  { title: 'Scaler × Wispr Flow', detail: 'Finalist' },
];
export const awayLine = 'Away from the keyboard: football, Clash of Clans, and music while I code.';
