// Only this route is dynamic. Preview deployments never forward form data.
const respond = (status, result = { accepted: false }) =>
  Response.json(result, { status, headers: {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex',
  } });

async function readEntry(request) {
  if (!request.body || Number(request.headers.get('content-length')) > 8192) return;
  const reader = request.body.getReader();
  let size = 0;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let text = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if ((size += value.byteLength) > 8192) {
      await reader.cancel();
      return;
    }
    text += decoder.decode(value, { stream: true });
  }
  const input = JSON.parse(text + decoder.decode());
  if (input?.consent !== true || input.website !== '' ||
      !['visit','apply'].includes(input.intent) || !['dh','assistant'].includes(input.job) ||
      typeof input.id !== 'string' ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(input.id) ||
      !['name','email','message'].every(key => typeof input[key] === 'string')) return;
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  if (!name || name.length > 80 || /[\u0000-\u001f\u007f\u2028\u2029]/u.test(name) ||
      email.length > 254 || !/^[a-z0-9_+.%'-]{1,64}@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
      message.length > 800 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(message)) return;
  return { id: input.id, intent: input.intent, job: input.job, name, email, message };
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (request.method !== 'POST') return respond(405);
  if (url.origin !== 'https://fshika.com' || url.search ||
      request.headers.get('origin') !== url.origin ||
      (request.headers.has('sec-fetch-site') && request.headers.get('sec-fetch-site') !== 'same-origin'))
    return respond(403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')) return respond(415);
  const entry = await readEntry(request).catch(() => undefined);
  if (!entry) return respond(400);

  // Keep the deployment URL out of static assets. Do not forward cookies or browser headers.
  const endpoint = env.RECRUIT_WEB_APP;
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint || '')) return respond(503);
  try {
    const signal = AbortSignal.timeout(22000);
    let res = await fetch(endpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      redirect: 'manual', body: JSON.stringify(entry), signal,
    });
    // Apps Script ContentService returns a one-time public response URL.
    if (res.status === 302 || res.status === 303) {
      const target = new URL(res.headers.get('location'));
      if (target.origin !== 'https://script.googleusercontent.com') return respond(502);
      res = await fetch(target.href, { redirect: 'error', signal });
    }
    if (!res.ok) return respond(502);
    const result = await res.json();
    if (result?.busy === true) return respond(429);
    if (result?.accepted !== true || result.id !== entry.id) return respond(502);
    return respond(200, { accepted: true, id: entry.id, intent: entry.intent, job: entry.job });
  } catch {
    return respond(503);
  }
}
