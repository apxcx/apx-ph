import adminWorker from './cloudflare/user-admin-worker.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/admin' || url.pathname.startsWith('/api/admin/')) {
      return adminWorker.fetch(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  }
};
