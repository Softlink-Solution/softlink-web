import { Resend } from 'resend'

export interface ContactEnv {
  RESEND_API_KEY?: string
  ADMIN_EMAIL?: string
  FROM_EMAIL?: string
}

export interface HandlerResult {
  status: number
  body: Record<string, unknown>
}

const MAX_LENGTHS: Record<string, number> = {
  name: 120,
  email: 254,
  phone: 40,
  company: 160,
  service: 120,
  projectType: 120,
  budget: 120,
  message: 5000,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readField(
  input: Record<string, unknown>,
  key: string,
  { required = false }: { required?: boolean } = {},
): { ok: true; value: string } | { ok: false } {
  const raw = input[key]
  if (raw === undefined || raw === null || raw === '') {
    return required ? { ok: false } : { ok: true, value: '' }
  }
  if (typeof raw !== 'string') return { ok: false }
  const value = raw.trim()
  if (required && value === '') return { ok: false }
  if (value.length > (MAX_LENGTHS[key] ?? 500)) return { ok: false }
  return { ok: true, value }
}

function adminEmailHtml(fields: Record<string, string>): string {
  const rows = Object.entries(fields)
    .filter(([, v]) => v !== '')
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;">${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`,
    )
    .join('')
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
    <div style="background:#071322;padding:20px 24px;"><span style="color:#10b981;font-weight:bold;font-size:16px;">Softlink Solutions</span> <span style="color:#94a3b8;font-size:13px;">— new website inquiry</span></div>
    <table style="width:100%;border-collapse:collapse;">${rows}</table>
  </div>
</body></html>`
}

function visitorEmailHtml(name: string): string {
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
    <div style="background:#071322;padding:20px 24px;"><span style="color:#10b981;font-weight:bold;font-size:16px;">Softlink Solutions</span></div>
    <div style="padding:24px;color:#0f172a;font-size:15px;line-height:1.6;">
      <p>Hi ${escapeHtml(name)},</p>
      <p>Thanks for reaching out — we've received your message and a member of our team will get back to you shortly.</p>
      <p style="color:#64748b;font-size:13px;">Softlink Solutions · Hargeisa, Somaliland · <a href="https://www.softlinksolution.org" style="color:#10b981;">softlinksolution.org</a></p>
    </div>
  </div>
</body></html>`
}

export async function handleContactSubmission(
  input: unknown,
  env: ContactEnv,
): Promise<HandlerResult> {
  try {
    if (!isPlainObject(input)) {
      return { status: 400, body: { ok: false, error: 'Invalid request.' } }
    }

    // Honeypot: bots fill hidden fields; pretend success and send nothing.
    const honeypot = input.website
    if (typeof honeypot === 'string' && honeypot.trim() !== '') {
      return { status: 200, body: { ok: true } }
    }

    const fields: Record<string, string> = {}
    const spec: Array<[string, boolean]> = [
      ['name', true],
      ['email', true],
      ['phone', false],
      ['company', false],
      ['service', false],
      ['projectType', false],
      ['budget', false],
      ['message', true],
    ]
    for (const [key, required] of spec) {
      const result = readField(input, key, { required })
      if (!result.ok) {
        return { status: 400, body: { ok: false, error: `Invalid or missing field: ${key}` } }
      }
      fields[key] = result.value
    }

    if (!EMAIL_RE.test(fields.email)) {
      return { status: 400, body: { ok: false, error: 'Please enter a valid email address.' } }
    }

    if (!env.RESEND_API_KEY) {
      return { status: 500, body: { ok: false, error: 'Email service is not configured.' } }
    }

    const resend = new Resend(env.RESEND_API_KEY)
    const from = env.FROM_EMAIL || 'Softlink Solutions <noreply@softlinksolution.org>'
    const admin = env.ADMIN_EMAIL || 'info@softlinksolution.org'

    const labels: Record<string, string> = {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      company: 'Company',
      service: 'Service',
      projectType: 'Project type',
      budget: 'Budget',
      message: 'Message',
    }
    const adminFields = Object.fromEntries(
      Object.entries(fields).map(([k, v]) => [labels[k] ?? k, v]),
    )

    const [adminResult, visitorResult] = await Promise.all([
      resend.emails.send({
        from,
        to: admin,
        subject: `New website inquiry — ${fields.name}`,
        html: adminEmailHtml(adminFields),
      }),
      resend.emails.send({
        from,
        to: fields.email,
        subject: 'We received your message — Softlink Solutions',
        html: visitorEmailHtml(fields.name),
      }),
    ])

    if (adminResult.error || visitorResult.error) {
      return {
        status: 502,
        body: { ok: false, error: 'Failed to send message. Please try again or contact us on WhatsApp.' },
      }
    }

    return { status: 200, body: { ok: true } }
  } catch {
    return { status: 500, body: { ok: false, error: 'Something went wrong. Please try again.' } }
  }
}
