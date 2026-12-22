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
  quote: 'I like problems where the interesting part is the',
  emphasis: 'edge case.',
  text: "I'm a third-year computer science student in Solapur. I build full-stack apps and ML systems. My projects include a multilingual voice app for health workers and a checkout system that keeps an AI agent on a budget.",
  facts: [
    { k: 'Studying', icon: 'edu', v: 'BTech CSE', detail: 'Walchand Institute of Technology, Solapur' },
    { k: 'CGPA', icon: 'star', v: '9.24' },
    { k: 'Languages', icon: 'chat', v: 'English & Hindi' },
    { k: 'Community management', icon: 'people', v: 'Discord & YouTube' },
  ],
  pillars: [
    {
      title: 'Reliability', icon: 'shield',
      text: 'What if the network drops during a visit? Asha Awaaz saves the record on the device and syncs it when the connection returns.',
      labels: ['Offline', 'Queued', 'Synced'],
    },
    {
      title: 'Intelligence', icon: 'chip',
      text: 'Asha Awaaz reads back what it heard before saving. In Pay-pipeline, a separate policy engine checks every purchase the AI agent proposes.',
      labels: ['AI agent', 'Policy check', 'Decision'],
    },
    {
      title: 'Engineering', icon: 'code',
      text: 'I build interfaces in React and APIs with Node.js and FastAPI. I use MongoDB and SQLite for storage, Docker for packaging and Vitest for tests.',
      labels: ['React', 'API', 'Database'],
    },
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
