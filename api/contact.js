// Vercel Node serverless function — discovery-call form handler.
// POST /api/contact  { name, email, company?, projectType?, budget?, timeline?, message }
// Sends an email via Resend to OWNER_EMAIL, with the submitter as Reply-To.
//
// Env vars required in Vercel (Production + Preview):
//   RESEND_API_KEY       — from https://resend.com/api-keys
//   CONTACT_TO_EMAIL     — optional override (defaults to pratyush.aswal@gmail.com)
//   CONTACT_FROM_EMAIL   — optional override (defaults to onboarding@resend.dev)
//
// Local dev: vite proxies /api/* requests via package.json scripts? No — Vite alone
// can't run serverless functions. Test against `vercel dev` (npm i -g vercel) or
// against the live preview deployment. The endpoint returns a clear error when the
// API key is missing, so the UI works in dev (form posts, shows "service unavailable").

const OWNER_EMAIL = 'pratyush.aswal@gmail.com'
const SANDBOX_FROM = 'Invoice Generator <onboarding@resend.dev>'

const ALLOWED_PROJECT_TYPES = new Set([
  'saas', 'marketing-site', 'internal-tool', 'mobile-app', 'other',
])
const ALLOWED_BUDGETS = new Set([
  'under-5k', '5k-15k', '15k-50k', '50k-plus', 'unsure',
])
const ALLOWED_TIMELINES = new Set([
  'asap', '1-3-months', '3-6-months', 'exploring',
])

const labelMap = {
  projectType: {
    'saas': 'SaaS product',
    'marketing-site': 'Marketing site',
    'internal-tool': 'Internal tool',
    'mobile-app': 'Mobile app',
    'other': 'Other',
  },
  budget: {
    'under-5k': 'Under $5k',
    '5k-15k': '$5k – $15k',
    '15k-50k': '$15k – $50k',
    '50k-plus': '$50k+',
    'unsure': 'Not sure yet',
  },
  timeline: {
    'asap': 'ASAP',
    '1-3-months': '1 – 3 months',
    '3-6-months': '3 – 6 months',
    'exploring': 'Just exploring',
  },
}

function isEmail(s) {
  return typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 254
}

function htmlEscape(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function row(label, value) {
  if (!value) return ''
  const v = htmlEscape(value).replaceAll('\n', '<br/>')
  return `
    <tr>
      <td style="padding:8px 12px;color:#6b7280;font-size:13px;background:#f9fafb;border-radius:6px 0 0 6px;width:140px;vertical-align:top;">${htmlEscape(label)}</td>
      <td style="padding:8px 12px;color:#111827;font-size:14px;background:#fff;border-radius:0 6px 6px 0;">${v}</td>
    </tr>
  `
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' })
  }

  let body = req.body
  // Vercel parses JSON automatically when Content-Type: application/json,
  // but be defensive.
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { body = {} }
  }
  body = body || {}

  // Honeypot — bots fill this; humans never see it
  if (body.website && String(body.website).trim() !== '') {
    return res.status(200).json({ ok: true })
  }

  const name = String(body.name || '').trim()
  const email = String(body.email || '').trim()
  const company = String(body.company || '').trim()
  const projectType = String(body.projectType || '').trim()
  const budget = String(body.budget || '').trim()
  const timeline = String(body.timeline || '').trim()
  const message = String(body.message || '').trim()

  const fieldErrors = {}
  if (!name)                         fieldErrors.name = 'Please tell me your name.'
  if (name.length > 120)             fieldErrors.name = 'That name is unusually long.'
  if (!isEmail(email))               fieldErrors.email = 'Please enter a valid email.'
  if (!message)                      fieldErrors.message = 'Please share a few lines about your project.'
  if (message.length > 5000)         fieldErrors.message = 'Please keep the message under 5,000 characters.'
  if (projectType && !ALLOWED_PROJECT_TYPES.has(projectType)) fieldErrors.projectType = 'Invalid option.'
  if (budget && !ALLOWED_BUDGETS.has(budget))                 fieldErrors.budget = 'Invalid option.'
  if (timeline && !ALLOWED_TIMELINES.has(timeline))           fieldErrors.timeline = 'Invalid option.'

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({ ok: false, error: 'Validation failed', fieldErrors })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set')
    return res.status(503).json({
      ok: false,
      error: "Email service isn't configured yet. Please email pratyush.aswal@gmail.com directly.",
    })
  }

  const to = process.env.CONTACT_TO_EMAIL || OWNER_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL || SANDBOX_FROM
  const prefix = process.env.CONTACT_SUBJECT_PREFIX || '[Invoice Generator]'
  const subject = `${prefix} Demo request — ${name}${company ? ` (${company})` : ''}`

  const html = `
    <div style="font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;background:#f4f6fb;padding:24px;">
      <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">
        <div style="background:#4f46e5;height:6px;"></div>
        <div style="padding:24px 28px;">
          <div style="font-size:12px;font-weight:600;color:#4f46e5;letter-spacing:.08em;text-transform:uppercase;">New demo request</div>
          <h1 style="margin:8px 0 0;font-size:22px;color:#111827;font-weight:700;">${htmlEscape(name)} wants to talk</h1>
          ${company ? `<div style="margin-top:4px;color:#6b7280;font-size:14px;">${htmlEscape(company)}</div>` : ''}
          <table style="width:100%;border-collapse:separate;border-spacing:0 6px;margin-top:20px;">
            ${row('Email', email)}
            ${row('Company / role', company)}
            ${row('Project type', labelMap.projectType[projectType])}
            ${row('Budget', labelMap.budget[budget])}
            ${row('Timeline', labelMap.timeline[timeline])}
          </table>
          <div style="margin-top:20px;padding:16px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
            <div style="font-size:12px;font-weight:600;color:#6b7280;letter-spacing:.06em;text-transform:uppercase;margin-bottom:8px;">Project notes</div>
            <div style="color:#111827;font-size:14px;line-height:1.55;white-space:pre-wrap;">${htmlEscape(message)}</div>
          </div>
          <div style="margin-top:24px;padding-top:16px;border-top:1px solid #e5e7eb;color:#9ca3af;font-size:12px;">
            Submitted via the Invoice Generator landing page. Hit reply to respond directly to ${htmlEscape(name)}.
          </div>
        </div>
      </div>
    </div>
  `

  const plain = [
    `New demo request`,
    ``,
    `Name:     ${name}`,
    `Email:    ${email}`,
    company    ? `Company:  ${company}` : null,
    projectType ? `Project:  ${labelMap.projectType[projectType]}` : null,
    budget     ? `Budget:   ${labelMap.budget[budget]}` : null,
    timeline   ? `Timeline: ${labelMap.timeline[timeline]}` : null,
    ``,
    `Notes:`,
    message,
  ].filter(Boolean).join('\n')

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        html,
        text: plain,
      }),
    })

    if (!r.ok) {
      const text = await r.text().catch(() => '')
      console.error('[contact] Resend error', r.status, text)
      return res.status(502).json({
        ok: false,
        error: "Couldn't send the message right now. Please email pratyush.aswal@gmail.com directly.",
      })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('[contact] fetch failed', err)
    return res.status(502).json({
      ok: false,
      error: "Couldn't reach the email service. Please email pratyush.aswal@gmail.com directly.",
    })
  }
}
