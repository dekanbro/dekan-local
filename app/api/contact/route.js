const attempts = new Map();
const windowMs = 15 * 60 * 1000;
const fail = (message, status) => Response.json({ error: message }, { status });

export async function POST(request) {
  const origin = request.headers.get('origin');
  // Compare the public Host, since Railway terminates HTTPS before Next.js.
  if (origin) {
    try {
      if (new URL(origin).host !== (request.headers.get('host') || new URL(request.url).host)) return fail('Invalid origin', 403);
    } catch { return fail('Invalid origin', 403); }
  }
  if (!request.headers.get('content-type')?.startsWith('application/json')) return fail('Expected JSON', 415);
  // Bound the streamed body as well as any declared content length.
  const reader = request.body?.getReader();
  if (!reader) return fail('Missing message', 400);
  let bytes = 0;
  const chunks = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 24000) { await reader.cancel(); return fail('Message too long', 413); }
    chunks.push(value);
  }
  let body;
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { return fail('Invalid message', 400); }
  if (!body || typeof body !== 'object') return fail('Invalid message', 400);
  if (body.website) return Response.json({ ok: true });
  const { name, email, message } = body;
  if (typeof name !== 'string' || !name.trim() || name.length > 100 || /[\r\n]/.test(name) ||
      typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof message !== 'string' || !message.trim() || message.length > 5000) return fail('Check your details', 400);
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  // Railway supplies this proxy header. This per-instance limiter is a basic abuse guard.
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const attempt = attempts.get(ip) || { count: 0, until: now + windowMs };
  if (attempt.count >= 5 || attempts.size >= 10000) return fail('Please try again later', 429);
  attempt.count += 1;
  attempts.set(ip, attempt);
  const key = process.env.SENDGRID_API_KEY;
  const sender = process.env.SENDGRID_FROM_EMAIL;
  if (!key || !sender) return fail('Email is temporarily unavailable', 503);
  try {
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST', signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: 'dekan@raidguild.org' }] }],
        from: { email: sender, name: 'Dekan website' },
        reply_to: { email, name: name.trim() },
        subject: 'A message from your personal site',
        content: [{ type: 'text/plain', value: `From: ${name.trim()} <${email}>\n\n${message.trim()}` }],
      }),
    });
    if (response.status !== 202) return fail('Unable to send right now', 502);
    return Response.json({ ok: true });
  } catch { return fail('Unable to send right now', 502); }
}
