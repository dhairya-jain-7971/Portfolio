export const GITHUB = 'https://github.com/dhairya-jain-7971';
export const email = 'dhairyajain7971@gmail.com';
export const resume = 'Dhairya-Jain-Resume.pdf';

export const socials = [
  { key: 'gh', label: 'GitHub', icon: 'fab fa-github', href: GITHUB },
  { key: 'li', label: 'LinkedIn', icon: 'fab fa-linkedin-in', href: 'https://www.linkedin.com/in/dhairya-jain-80b278312/' },
  { key: 'lc', label: 'LeetCode', icon: 'fas fa-code', href: 'https://leetcode.com/u/dhairya_jain_7971/' },
  { key: 'ig', label: 'Instagram', icon: 'fab fa-instagram', href: 'https://www.instagram.com/dhairya_jn_07/' },
];

export const about = {
  quote: 'I like problems where the interesting part is the edge case.',
  academic: [
    'BTech in Computer Science, Walchand Institute of Technology, Solapur',
    'September 2024 – present · CGPA 9.24',
    'Machine Learning certification, Apna College',
  ],
  interests: [
    'Apps that keep working offline and recover cleanly',
    'Security boundaries around AI agents',
    'Machine learning and end-to-end web systems',
    'Data structures and algorithms (my LeetCode profile is linked below)',
  ],
  outside: [
    'Football, Clash of Clans and music while I code',
    'Discord and YouTube community management: moderation, member engagement, creator support',
  ],
};

export const skillGroups = [
  { title: 'Languages & fundamentals', items: ['Python', 'Java', 'JavaScript', 'SQL', 'Data structures & algorithms', 'OOP', 'DBMS', 'Operating systems', 'Computer networks'] },
  { title: 'Frontend & backend', items: ['React', 'HTML & CSS', 'PWA', 'Node.js', 'Express.js', 'FastAPI', 'Signed sessions', 'Webhooks'] },
  { title: 'Databases & infrastructure', items: ['MongoDB', 'SQLite', 'IndexedDB', 'Docker Compose', 'Render', 'Vercel'] },
  { title: 'Machine learning & AI', items: ['Machine learning', 'LlamaIndex', 'LLM agents', 'Speech-to-text'] },
  { title: 'Developer tools', items: ['Git', 'GitHub', 'Vitest', 'Figma', 'Razorpay APIs'] },
];

// `image` is optional: put a screenshot in /public/projects and set image: 'projects/name.png'. `demo` is optional too.
export const projects = [
  {
    id: 'asha', title: 'Asha Awaaz', href: `${GITHUB}/asha-awaaz`, demo: null, image: null,
    blurb: 'An offline-first PWA for health workers. They log pregnancy and newborn visits by speaking, in Hindi, Marathi or English.',
    built: [
      'Voice input through Gnani speech-to-text, with a browser fallback.',
      'IndexedDB sync with a write queue and last-write-wins conflict handling.',
      'Node and MongoDB backend with scrypt-hashed PINs, signed sessions and a nurse dashboard.',
      'Containerised with Docker Compose, deployed on Render and Vercel, covered by Vitest tests.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'IndexedDB', 'Docker', 'Vitest'],
  },
  {
    id: 'pay', title: 'Pay-pipeline', href: `${GITHUB}/pay-pipeline`, demo: null, image: null,
    blurb: 'A multi-agent commerce system where an AI buyer completes payment flows (Razorpay test mode) without being trusted with the money.',
    built: [
      'LlamaIndex, FastAPI and SQLite on Razorpay test-mode APIs, end to end.',
      'The untrusted LLM orchestrator is isolated from a rule-based policy engine: spend limits, idempotency, human-approval gates.',
      'Payment state verified through signed webhooks and API reconciliation.',
      'Every action recorded in an HMAC-signed, hash-chained audit trail.',
    ],
    stack: ['Python', 'FastAPI', 'LlamaIndex', 'SQLite', 'Razorpay'],
  },
];

export const achievements = [
  { title: 'Smart India Hackathon', detail: 'Institute level, two editions.' },
  { title: 'Scaler × Wispr Flow', detail: 'Finalist.' },
  { title: 'Machine Learning certification', detail: 'Apna College.' },
];
