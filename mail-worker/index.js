// Verschickt eine Anfrage über Cloudflare Email Sending. Absender und Empfänger stehen fest
// (wrangler.jsonc), von außen kommen nur Antwortadresse, Betreff und Text.
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);
    let m;
    try { m = await request.json(); } catch { return json({ ok: false, error: 'format' }, 400); }
    const subject = String(m.subject || '').replace(/\s+/g, ' ').slice(0, 200);
    const text = String(m.text || '').slice(0, 8000);
    const replyTo = String(m.replyTo || '').replace(/\s+/g, '').slice(0, 200);
    if (!subject || !text) return json({ ok: false, error: 'fields' }, 422);
    try {
      const res = await env.EMAIL.send({
        from: { email: env.MAIL_FROM, name: 'VITAKT Webseite' },
        to: env.MAIL_TO,
        ...(replyTo ? { replyTo } : {}),
        subject,
        text,
      });
      return json({ ok: true, id: res && res.messageId });
    } catch (err) {
      console.error('Mailversand fehlgeschlagen', err && err.code, err && err.message);
      return json({ ok: false, error: 'send', code: (err && err.code) || null }, 502);
    }
  },
};
