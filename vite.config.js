import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// In `npm run dev`, serve /api/contact with the same handler Vercel runs in production,
// so the form works locally. The secrets come from .env into process.env (server side only).
const devApi = () => ({
  name: 'dev-api',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/api/contact', async (req, res) => {
      const { default: handler } = await server.ssrLoadModule('/api/contact.js');
      return handler(req, res);
    });
  },
});

// base './' keeps asset paths relative so the build works on any host
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ''); // '' = load every var, but only into the Node process
  for (const k of ["RESEND_API_KEY", "CONTACT_TO_EMAIL"]) if (env[k]) process.env[k] = env[k];
  return { base: './', plugins: [react(), devApi()] };
});
