// Nimmt die Anfrage aus dem Kontaktformular an und schickt sie als E-Mail an das Postfach.
// Läuft als Cloudflare Pages Function unter /api/anfrage. Versand über Cloudflare Email Sending.
// Nötige Einstellungen im Pages-Projekt (Settings > Variables and Secrets):
//   CF_ACCOUNT_ID  Konto-ID
//   MAIL_TOKEN     API-Token mit der Berechtigung "Email Sending Write" (als Secret)
//   MAIL_FROM      Absender auf der freigeschalteten Versand-Domain
//   MAIL_TO        Postfach, in dem die Anfragen landen (in Cloudflare als Zieladresse bestätigt)

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\s+/g, ' ');

export async function onRequestPost({ request, env }) {
  // Nur Anfragen von der eigenen Seite
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ ok: false, error: 'origin' }, 403);
  if (Number(request.headers.get('content-length') || 0) > 20000) return json({ ok: false, error: 'size' }, 413);

  let data;
  try { data = await request.json(); } catch { return json({ ok: false, error: 'format' }, 400); }

  // Unsichtbares Feld: füllt nur ein Bot aus. Wir tun so, als wäre alles gut.
  if (clean(data.website, 200)) return json({ ok: true });

  const name = oneLine(data.name, 120);
  const email = oneLine(data.email, 200);
  const company = oneLine(data.company, 160);
  const topic = oneLine(data.topic, 60) || 'Anfrage';
  const message = clean(data.message, 5000);
  const fields = [];
  if (!name) fields.push('name');
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(email)) fields.push('email');
  if (message.length < 3) fields.push('message');
  if (fields.length) return json({ ok: false, error: 'fields', fields }, 422);

  if (!env.CF_ACCOUNT_ID || !env.MAIL_TOKEN || !env.MAIL_FROM || !env.MAIL_TO) return json({ ok: false, error: 'setup' }, 503);

  const text = `Neue Anfrage über die VITAKT-Webseite\n\nName: ${name}\nUnternehmen: ${company || '–'}\nE-Mail: ${email}\nThema: ${topic}\n\n${message}\n`;
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
    method: 'POST',
    headers: { authorization: `Bearer ${env.MAIL_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [env.MAIL_TO], reply_to: email, subject: `Anfrage: ${topic} (${name})`, text }),
  });
  const out = await res.json().catch(() => null);
  if (!res.ok || !out || !out.success) {
    console.error('Mailversand fehlgeschlagen', res.status, JSON.stringify(out && out.errors));
    return json({ ok: false, error: 'send' }, 502);
  }
  return json({ ok: true });
}

// Alles außer POST: kein Inhalt
export const onRequest = () => json({ ok: false, error: 'method' }, 405);
