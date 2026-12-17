// Vercel serverless contact endpoint. Set RESEND_API_KEY and CONTACT_TO in project settings.
// The static website remains deployable without this endpoint; the form displays an email fallback.
module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const origin = req.headers.origin;
  const allowed = process.env.ALLOWED_ORIGIN;
  if (allowed && origin && origin !== allowed) return res.status(403).json({ error: 'Request origin not allowed.' });
  const body = req.body || {};
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const service = String(body.service || '').trim();
  const message = String(body.message || '').trim();
  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !service || !message || message.length > 4000) {
    return res.status(400).json({ error: 'Please provide a valid name, email, service and message.' });
  }
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO) {
    return res.status(503).json({ error: 'The enquiry service is not configured yet. Please email hello@syntrixsolutions.com.' });
  }
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Syntrix Website <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO],
        reply_to: email,
        subject: 'Website enquiry: ' + service,
        text: 'Name: ' + name + '\nEmail: ' + email + '\nService: ' + service + '\n\n' + message
      })
    });
    if (!response.ok) return res.status(502).json({ error: 'The email provider could not accept the enquiry. Please email us directly.' });
    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(502).json({ error: 'Unable to send the enquiry right now. Please email us directly.' });
  }
};