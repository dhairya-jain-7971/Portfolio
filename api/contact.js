// Vercel serverless function: POST /api/contact
// Sends the contact-form message to your inbox through Resend (https://resend.com).
// Secrets live only on the server, in env vars WITHOUT a VITE_ prefix, so Vite never
// puts them in the browser bundle:
//   RESEND_API_KEY    - Resend API key
//   CONTACT_TO_EMAIL  - where messages go (on Resend's free plan without a verified domain,
//                       this must be the email you signed up to Resend with)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body; // Vercel already parsed it
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 20000) throw new Error('too large');
  }
  return JSON.parse(raw || '{}');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { success: false, message: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return send(res, 500, { success: false, message: 'Form is not configured on the server' });

  let data;
  try {
    data = await readBody(req);
  } catch {
    return send(res, 400, { success: false, message: 'Invalid request' });
  }

  if (data.botcheck) return send(res, 200, { success: true }); // honeypot: pretend success, drop it

  const name = String(data.name || '').trim().slice(0, 100);
  const email = String(data.email || '').trim().slice(0, 150);
  const message = String(data.message || '').trim().slice(0, 5000);
  if (!name || !email || !message) return send(res, 400, { success: false, message: 'Missing fields' });
  if (!EMAIL_RE.test(email)) return send(res, 400, { success: false, message: 'Invalid email' });

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [to],
        reply_to: email, // hitting Reply in your inbox answers the visitor
        subject: `Portfolio message from ${name.replace(/[\r\n]+/g, ' ')}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });
    if (!r.ok) {
      const json = await r.json().catch(() => ({}));
      console.error('Resend rejected the email:', r.status, json.message || json.name);
      return send(res, 502, { success: false, message: 'Mail service error' });
    }
    return send(res, 200, { success: true });
  } catch (err) {
    console.error('Resend request failed:', err);
    return send(res, 502, { success: false, message: 'Mail service unreachable' });
  }
}
