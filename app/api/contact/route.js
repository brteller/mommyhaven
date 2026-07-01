// Handles all form submissions (contact, volunteer, donation, newsletter).
//
// Behaviour:
//   1. Optionally verifies Google reCAPTCHA v3 (only if RECAPTCHA_SECRET_KEY is set).
//   2. Forwards the submission as JSON to CONTACT_WEBHOOK_URL if configured
//      (e.g. a Zapier/Make webhook, an email service, or your own endpoint).
//   3. Always logs the submission on the server and returns { ok: true } so the
//      forms work out of the box in development, even with no backend connected.
//
// To capture leads, set CONTACT_WEBHOOK_URL in your environment (see .env.example).

const CONTACT_WEBHOOK = process.env.CONTACT_WEBHOOK_URL;
const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;
const RECAPTCHA_MIN_SCORE = parseFloat(process.env.RECAPTCHA_MIN_SCORE || '0.5');

async function verifyRecaptcha(token, remoteIp) {
  // If no secret is configured, skip verification (forms still work).
  if (!RECAPTCHA_SECRET_KEY) return { success: true, skipped: true };
  if (!token) return { success: false, error: 'missing-token' };

  const params = new URLSearchParams({ secret: RECAPTCHA_SECRET_KEY, response: token });
  if (remoteIp) params.append('remoteip', remoteIp);

  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    const data = await res.json();
    if (!data.success) return { success: false, error: 'verification-failed' };
    if (typeof data.score === 'number' && data.score < RECAPTCHA_MIN_SCORE) {
      return { success: false, error: 'low-score', score: data.score };
    }
    return { success: true, score: data.score };
  } catch (err) {
    console.error('reCAPTCHA verification error:', err);
    return { success: false, error: 'verification-error' };
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { recaptchaToken, ...formData } = body || {};

    const remoteIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      undefined;

    const verification = await verifyRecaptcha(recaptchaToken, remoteIp);
    if (!verification.success) {
      return Response.json({ ok: false, error: 'captcha-failed' }, { status: 400 });
    }

    const submission = {
      ...formData,
      submittedAt: new Date().toISOString(),
      formType: formData.formType || 'contact',
    };

    // Server-side record (visible in your hosting logs).
    console.log('[Mommy Haven form submission]', submission);

    // Forward to your webhook / CRM if configured.
    if (CONTACT_WEBHOOK) {
      try {
        const res = await fetch(CONTACT_WEBHOOK, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submission),
        });
        if (!res.ok) {
          console.error('Webhook forward failed:', res.status);
          return Response.json({ ok: false, error: 'forward-failed' }, { status: 502 });
        }
      } catch (err) {
        console.error('Webhook forward threw:', err);
        return Response.json({ ok: false, error: 'forward-error' }, { status: 502 });
      }
    }

    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return Response.json({ ok: false }, { status: 500 });
  }
}
