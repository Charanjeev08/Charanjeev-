// Contact form endpoint. The browser posts here; this forwards to FormSubmit.
// The destination inbox lives only in the CONTACT_EMAIL environment variable in Vercel,
// so no email address ever appears in the site's code or pages.
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';

export const prerender = false;

const MAX = { name: 100, email: 200, website: 200, budget: 100, note: 3000 };
const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const POST: APIRoute = async ({ request }) => {
  const to = getSecret('CONTACT_EMAIL');
  if (!to) return json({ ok: false, error: 'not_configured' }, 503);

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Honeypot: real people never fill this hidden field. Pretend success so bots move on.
  if (typeof data._honey === 'string' && data._honey.trim() !== '') return json({ ok: true });

  const clean = (k: keyof typeof MAX) => String(data[k] ?? '').trim().slice(0, MAX[k]);
  const fields = { name: clean('name'), email: clean('email'), website: clean('website'), budget: clean('budget'), note: clean('note') };
  if (!fields.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return json({ ok: false, error: 'invalid' }, 400);

  try {
    const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://www.charanjeev.com',
        Referer: 'https://www.charanjeev.com/homepage',
      },
      body: JSON.stringify({
        Name: fields.name,
        Email: fields.email,
        Website: fields.website || '(not given)',
        'Monthly ad spend': fields.budget || '(not given)',
        Note: fields.note || '(none)',
        _replyto: fields.email,
        _subject: `New audit request from ${fields.name}`,
        _template: 'table',
        _captcha: 'false',
      }),
      signal: AbortSignal.timeout(15000),
    });
    const text = await r.text();
    let j: { success?: unknown; message?: unknown } = {};
    try { j = JSON.parse(text); } catch { /* non-JSON reply */ }
    if (r.ok && String(j.success) === 'true') return json({ ok: true });
    // Short reason for debugging, with any email addresses removed.
    const reason = String(j.message ?? text).replace(/[^\s@]+@[^\s@]+/g, '[email]').slice(0, 200);
    return json({ ok: false, error: 'upstream', status: r.status, reason }, 502);
  } catch (e) {
    return json({ ok: false, error: 'upstream', reason: String((e as Error)?.name ?? e) }, 502);
  }
};
