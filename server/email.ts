/**
 * Tells the coach by email (Brevo). The booking is already saved when this runs, so a
 * failure is logged and never shown to the parent as a failed booking.
 */
export async function emailCoach(subject: string, lines: string[], replyTo: { email: string; name: string }): Promise<boolean> {
  const { BREVO_API_KEY: key, BOOKING_EMAIL_FROM: from, BOOKING_EMAIL_TO: to } = process.env;
  if (!key || !from || !to) {
    console.error('Coach email not sent: BREVO_API_KEY, BOOKING_EMAIL_FROM and BOOKING_EMAIL_TO must all be set.');
    return false;
  }
  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Harris Hockey website', email: from },
        to: to.split(',').map((address) => ({ email: address.trim() })).filter((entry) => entry.email),
        replyTo,
        subject: subject.replace(/\s+/g, ' '),
        textContent: lines.join('\n'),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error(`Coach email not sent: Brevo answered ${response.status}.`);
    return response.ok;
  } catch (error) {
    console.error('Coach email not sent:', (error as Error).message);
    return false;
  }
}
