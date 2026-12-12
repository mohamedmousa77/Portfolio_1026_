// Sends a contact-form message by e-mail through Web3Forms (https://web3forms.com).
// The access key is meant to be public: it only lets this form send mail to the
// address it was created for. Set it as VITE_WEB3FORMS_KEY (.env locally, a
// GitHub Actions secret for the deployed site).
const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  topic?: string | null;
}

export async function sendContactMessage({ name, email, message, topic }: ContactMessage): Promise<void> {
  if (!ACCESS_KEY) throw new Error('VITE_WEB3FORMS_KEY is not set');

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: `Portfolio: nuovo messaggio da ${name}${topic ? ` (${topic})` : ''}`,
      from_name: 'mohamedmousa.it',
      name,
      email,
      replyto: email,
      topic: topic ?? '',
      message,
    }),
  });

  const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
  if (!res.ok || !data?.success) throw new Error(data?.message || `Contact form failed (${res.status})`);
}
