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
  text: 'Third-year CS student with hands-on experience building end-to-end web apps and ML systems: offline-first apps, multi-language voice input, secure backends, and agent systems with real guardrails.',
  facts: [
    { k: 'Studying', v: 'BTech CSE, Walchand Institute of Technology, Solapur' },
    { k: 'CGPA', v: '9.24', accent: true },
    { k: 'Looking for', v: 'SWE and ML internships' },
    { k: 'Speaks', v: 'English, Hindi' },
  { k: 'Also', v: 'Discord and YouTube community management' },
  ],
};

export const skills = [
  { k: 'Languages', items: ['Python', 'Java', 'JavaScript', 'SQL'] },
  { k: 'Frontend & backend', items: ['React', 'HTML & CSS', 'PWA', 'Node.js', 'Express.js', 'FastAPI', 'Webhooks', 'Signed sessions'] },
  { k: 'Databases & infrastructure', items: ['MongoDB', 'SQLite', 'IndexedDB', 'Docker Compose', 'Render', 'Vercel'] },
  { k: 'AI / ML', items: ['Machine learning', 'LlamaIndex', 'LLM agents', 'Speech-to-text', 'ML certification, Apna College'] },
  { k: 'Tools & fundamentals', items: ['Git & GitHub', 'Vitest', 'Figma', 'Razorpay APIs', 'DSA', 'OOP', 'DBMS', 'OS', 'Computer networks'] },
];

// Every image below is a real screen from the project: Asha Awaaz screens come from its README,
// Pay-pipeline screens were captured from the app running locally in its offline simulator mode.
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
    shots: [
      { src: 'projects/asha-1-awaaz.png', alt: 'Asha Awaaz home screen in Hindi: a greeting, a high-risk follow-up alert and a large microphone button' },
      { src: 'projects/asha-2-session-risk.png', alt: 'Asha Awaaz voice session reading back an extracted visit and flagging risk' },
      { src: 'projects/asha-3-mareez.png', alt: 'Asha Awaaz patient list with pregnancy progress and visit status' },
    ],
    shotNote: 'Screens from the project README.',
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
    shots: [
      { src: 'projects/pay-guardrails.jpg', alt: 'Pay-pipeline guardrails screen: per-transaction ceiling, approval threshold, cumulative spend cap and allowed categories' },
      { src: 'projects/pay-audit.jpg', alt: 'Pay-pipeline audit chain: hash-chained, HMAC-signed ledger with success, pending and denied events' },
    ],
    shotNote: 'Captured from the app running locally in simulator mode.',
  },
];

export const achievements = [
  { title: 'Smart India Hackathon', detail: 'Institute-level qualification, two editions' },
  { title: 'Scaler × Wispr Flow', detail: 'Finalist' },
];
export const awayLine = 'Away from the keyboard: football, Clash of Clans, and music while I code.';
