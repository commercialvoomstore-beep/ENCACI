import { z } from 'zod';
import { CONTACT_EMAIL } from '@/lib/contact-links';

const contactSchema = z.object({
  nom: z.string().trim().min(1).max(100),
  prenoms: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  telephone: z.string().trim().min(1).max(50),
  objet: z.string().trim().min(1).max(200),
  message: z.string().trim().min(10).max(5000),
});

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function sendContactEmail(data: z.infer<typeof contactSchema>) {
    const apiKey = process.env['RESEND_API_KEY'];
    if (!apiKey) throw new Error('RESEND_API_KEY manquante');

    const from = process.env['RESEND_FROM_EMAIL'] ?? `ENCACI <${CONTACT_EMAIL}>`;
    const fullName = `${data.nom} ${data.prenoms}`;
    const rows: [string, string][] = [
      ['Nom', fullName],
      ['Email', data.email],
      ['Téléphone', data.telephone],
      ['Objet', data.objet],
    ];
    const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#1a1a1a">
<h2 style="margin:0 0 16px">Nouvelle demande de contact</h2>
<table style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;font-weight:bold">${k}</td><td>${escapeHtml(v)}</td></tr>`)
      .join('')}</table>
<h3 style="margin:24px 0 8px">Projet</h3>
<p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
</div>`;
    const text = `${rows.map(([k, v]) => `${k} : ${v}`).join('\n')}\n\n${data.message}`;

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [CONTACT_EMAIL],
        reply_to: data.email,
        subject: `Demande de contact ENCACI : ${data.objet}`,
        html,
        text,
      }),
    });

    if (!response.ok) {
      console.error('Resend error', response.status, await response.text());
      throw new Error('Envoi impossible');
    }
    return { ok: true as const };
}

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: 'Données invalides' }, { status: 400 });
  try {
    await sendContactEmail(parsed.data);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'Envoi impossible' }, { status: 500 });
  }
}
