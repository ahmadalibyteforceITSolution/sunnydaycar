import nodemailer from 'nodemailer'

const DEFAULT_TO_EMAIL = 'sunnyskiescare@gmail.com'

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default async function handler(req, res) {
  // CORS headers for safety
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method not allowed' })
  }

  const gmailUser = (process.env.GMAIL_USER || DEFAULT_TO_EMAIL).trim()
  const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '')
  const toEmail = (process.env.LEAD_TO_EMAIL || gmailUser || DEFAULT_TO_EMAIL).trim()

  if (!gmailAppPassword) {
    return res.status(503).json({
      ok: false,
      code: 'NOT_CONFIGURED',
      message: 'Email relay not configured yet (missing GMAIL_APP_PASSWORD in Vercel env vars).'
    })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {})
    const subject = body._subject || body.subject || 'New Inquiry - Sunny Skies Daycare Center'
    const replyTo = typeof body._replyto === 'string' && body._replyto.includes('@')
      ? body._replyto.trim()
      : undefined

    // Filter out internal underscore keys for the email body table
    const entries = Object.entries(body).filter(
      ([k, v]) => !k.startsWith('_') && v !== undefined && v !== null && String(v).trim() !== ''
    )

    if (entries.length === 0) {
      return res.status(400).json({ ok: false, message: 'Empty form submission.' })
    }

    const rowsHtml = entries
      .map(
        ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5eef7;font-weight:700;color:#0A3366;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5eef7;color:#334155;white-space:pre-wrap;">${escapeHtml(val)}</td>
        </tr>`
      )
      .join('')

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #d9edf7;border-radius:14px;overflow:hidden;">
        <div style="background:#0A3366;color:#ffffff;padding:20px 24px;">
          <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#38D0F5;font-weight:700;">Sunny Skies Daycare Center</div>
          <h2 style="margin:6px 0 0;font-size:20px;line-height:1.3;">${escapeHtml(subject)}</h2>
        </div>
        <div style="padding:20px 24px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${rowsHtml}
          </table>
          <p style="margin:20px 0 0;font-size:12px;color:#64748b;">
            Sent directly from sunnyskiesydaycarecenter.com
          </p>
        </div>
      </div>
    `

    const text = [
      subject,
      '----------------------------------------',
      ...entries.map(([k, v]) => `${k}: ${v}`)
    ].join('\n')

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword
      }
    })

    await transporter.sendMail({
      from: `"Sunny Skies Daycare Website" <${gmailUser}>`,
      to: toEmail,
      replyTo,
      subject,
      text,
      html
    })

    return res.status(200).json({ ok: true, success: true, message: 'Lead delivered successfully.' })
  } catch (err) {
    console.error('[api/lead] Failed to send email:', err)
    return res.status(500).json({
      ok: false,
      message: 'Failed to send email via Gmail SMTP.'
    })
  }
}
