export const GITHUB = 'https://github.com/dhairya-jain-7971';
export const email = 'dhairyajain7971@gmail.com';
export const resume = 'Dhairya-Jain-Resume.pdf';

export const socials = [
  { key: 'gh', label: 'GitHub', icon: 'fab fa-github', href: GITHUB },
  { key: 'li', label: 'LinkedIn', icon: 'fab fa-linkedin-in', href: 'https://www.linkedin.com/in/dhairya-jain-80b278312/' },
  { key: 'lc', label: 'LeetCode', icon: 'fas fa-code', href: 'https://leetcode.com/u/dhairya_jain_7971/' },
  { key: 'ig', label: 'Instagram', icon: 'fab fa-instagram', href: 'https://www.instagram.com/dhairya_jn_07/' },
];

export const facts = [
  { k: 'Studying', v: 'BTech CSE · Walchand Institute of Technology, Solapur' },
  { k: 'CGPA', v: '9.24' },
  { k: 'Looking for', v: 'SWE and ML internships' },
  { k: 'Speaks', v: 'English, Hindi' },
];

export const skillGroups = [
  { title: 'Languages', items: 'Python, Java, JavaScript, SQL' },
  { title: 'Web', items: 'React, Node.js, Express.js, HTML & CSS, PWA, IndexedDB, Figma' },
  { title: 'Data & services', items: 'MongoDB, SQLite, FastAPI' },
  { title: 'AI / ML', items: 'LlamaIndex, LLM agents, speech-to-text, machine learning (Apna College certification)' },
  { title: 'Security & payments', items: 'HMAC-signed audit trails, scrypt and signed sessions, webhooks, Razorpay APIs' },
  { title: 'Tooling', items: 'Git, GitHub, Docker Compose, Vitest, Render, Vercel' },
  { title: 'Fundamentals', items: 'Data structures & algorithms, OOP, DBMS, operating systems, computer networks' },
];

// `image` is optional: drop a screenshot in /public/projects and set e.g. image: '/projects/asha-awaaz.png'
export const projects = [
  {
    title: 'Asha Awaaz', href: `${GITHUB}/asha-awaaz`, image: null,
    blurb: 'An offline-first PWA for health workers. They log pregnancy and newborn visits by speaking, in Hindi, Marathi or English.',
    points: [
      'Voice input through Gnani speech-to-text, with a browser fallback.',
      'IndexedDB sync with a write queue and last-write-wins conflict handling.',
      'Node and MongoDB backend with scrypt-hashed PINs, signed sessions and a nurse dashboard.',
      'Containerised with Docker Compose, deployed on Render and Vercel, covered by Vitest tests.',
    ],
    spec: ['Offline-first PWA', 'Hindi · Marathi · English voice input', 'IndexedDB write queue', 'Docker Compose · Render · Vercel'],
    stack: 'React, Node.js, MongoDB, IndexedDB, Docker, Vitest',
  },
  {
    title: 'Pay-pipeline', href: `${GITHUB}/pay-pipeline`, image: null,
    blurb: 'A multi-agent commerce system where an AI buyer completes payment flows (Razorpay test mode) without being trusted with the money.',
    points: [
      'LlamaIndex, FastAPI and SQLite on Razorpay test-mode APIs, end to end.',
      'The untrusted LLM orchestrator is isolated from a rule-based policy engine: spend limits, idempotency, human-approval gates.',
      'Payment state verified through signed webhooks and API reconciliation.',
      'Every action recorded in an HMAC-signed, hash-chained audit trail.',
    ],
    spec: ['Untrusted LLM orchestrator', 'Rule-based policy engine', 'Signed webhooks + reconciliation', 'Hash-chained audit trail'],
    stack: 'Python, FastAPI, LlamaIndex, SQLite, Razorpay',
  },
];

export const achievements = [
  { title: 'Smart India Hackathon', detail: 'Institute level, two editions' },
  { title: 'Scaler × Wispr Flow', detail: 'Finalist' },
];

export const beyond = 'Football, Clash of Clans, and music while I code.';
