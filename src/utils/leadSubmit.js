export const LEAD_PHONE_E164 = '+17036061557'
export const LEAD_PHONE_DISPLAY = '(703) 606-1557'
export const LEAD_EMAIL = 'sunnyskiescare@gmail.com'
const PRIMARY_API_ENDPOINT = '/api/lead'
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${LEAD_EMAIL}`

/**
 * Read Google Ads / UTM attribution parameters from URL or sessionStorage
 * so Sponsored ad clicks & organic traffic are dynamically attributed to leads.
 */
function getCampaignAttribution() {
  if (typeof window === 'undefined') return {}
  try {
    const params = new URLSearchParams(window.location.search)
    const keys = ['gclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term']
    const found = {}
    keys.forEach((k) => {
      const val = params.get(k) || sessionStorage.getItem(`ss_${k}`)
      if (val) {
        sessionStorage.setItem(`ss_${k}`, val)
        found[k] = val
      }
    })
    return found
  } catch {
    return {}
  }
}

/**
 * Push a structured conversion event to GTM / GA4 / Google Ads dataLayer.
 */
export function trackLeadEvent(eventName, params = {}) {
  if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
    const attribution = getCampaignAttribution()
    window.dataLayer.push({
      event: eventName,
      ...attribution,
      ...params
    })
  }
}

/**
 * Cross-platform SMS deep link (works on iOS and Android).
 */
export function buildSmsUrl(text) {
  return `sms:${LEAD_PHONE_E164}?&body=${encodeURIComponent(text)}`
}

/**
 * WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(text) {
  return `https://wa.me/17036061557?text=${encodeURIComponent(text)}`
}

/**
 * Gmail web compose URL.
 */
export function buildGmailUrl(subject, body) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${LEAD_EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Native mailto URL.
 */
export function buildMailtoUrl(subject, body) {
  return `mailto:${LEAD_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Reliably dispatch a lead to sunnyskiescare@gmail.com via FormSubmit AJAX,
 * verifying the actual HTTP & JSON response instead of silently swallowing errors.
 */
export async function submitLead({ formName, subject, replyTo = '', fields = {} }) {
  const attribution = getCampaignAttribution()
  const payload = {
    _subject: subject,
    _captcha: 'false',
    _template: 'table',
    'Form Source': formName,
    'Traffic Channel': attribution.gclid
      ? 'Google Sponsored Ad (GCLID)'
      : attribution.utm_source || 'Organic / Direct',
    ...(attribution.utm_campaign ? { 'Ad Campaign': attribution.utm_campaign } : {}),
    ...(attribution.utm_term ? { 'Search Keyword': attribution.utm_term } : {}),
    'Page URL': typeof window !== 'undefined' ? window.location.href : 'https://www.sunnyskiesydaycarecenter.com',
    'Submitted At': new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }),
    ...fields
  }

  if (replyTo && replyTo.includes('@')) {
    payload._replyto = replyTo.trim()
  }

  let ok = false
  let message = ''

  // 1. Primary: Direct Vercel Serverless Gmail SMTP API (/api/lead)
  try {
    const apiRes = await fetch(PRIMARY_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    let apiData = null
    try {
      apiData = await apiRes.json()
    } catch {
      apiData = null
    }

    if (apiRes.ok && apiData && (apiData.ok === true || apiData.success === true)) {
      ok = true
      message = apiData.message || 'Lead delivered successfully.'
    } else {
      message = apiData?.message || `Primary API returned status ${apiRes.status}.`
    }
  } catch (err) {
    message = err?.message || 'Primary API unreachable.'
  }

  // 2. Secondary backup: FormSubmit AJAX (only tried if primary /api/lead didn't succeed)
  if (!ok) {
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      let data = null
      try {
        data = await response.json()
      } catch {
        data = null
      }

      const isSuccessFlag = data && (data.success === true || data.success === 'true')
      if (response.ok && isSuccessFlag) {
        ok = true
        message = data.message || 'Lead delivered successfully.'
      } else {
        ok = false
        message = data?.message || `Email relay returned status ${response.status}.`
      }
    } catch (err) {
      ok = false
      message = err?.message || 'Network error while sending form.'
    }
  }

  trackLeadEvent('generate_lead', {
    form_name: formName,
    delivery_status: ok ? 'delivered' : 'fallback_required',
    program: fields['Program'] || fields['Subject'] || 'General Inquiry'
  })

  return { ok, message }
}
