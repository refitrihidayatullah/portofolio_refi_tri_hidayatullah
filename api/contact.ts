
import { google } from 'googleapis'
import { Redis } from '@upstash/redis'
import { Ratelimit } from '@upstash/ratelimit'

// =====================================
// 1. RATE LIMITER
// =====================================

const redis = Redis.fromEnv()

const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(3, '10 m'),
  prefix: 'portfolio-contact',
  analytics: false,
})

// =====================================
// 2. GOOGLE SHEETS CLIENT
// =====================================
function getPrivateKey() {
  let k = (process.env.GOOGLE_PRIVATE_KEY || '').trim()
  // buang tanda kutip yang ikut tersimpan di env var
  if (
    (k.startsWith('"') && k.endsWith('"')) ||
    (k.startsWith("'") && k.endsWith("'"))
  ) {
    k = k.slice(1, -1)
  }
  // ubah \n literal jadi newline asli
  return k.replace(/\\n/g, '\n')
}

function getSheetsClient() {
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: getPrivateKey(),
    scopes: [
      'https://www.googleapis.com/auth/spreadsheets',
    ],
  })

  return google.sheets({
    version: 'v4',
    auth,
  })
}

// =====================================
// 3. TURNSTILE VERIFICATION
// =====================================

// async function verifyTurnstile(token, ip) {
//   const response = await fetch(
//     'https://challenges.cloudflare.com/turnstile/v0/siteverify',
//     {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         secret: process.env.TURNSTILE_SECRET_KEY,
//         response: token,
//         remoteip: ip,
//       }),
//       signal: AbortSignal.timeout(8000),
//     }
//   )

//   if (!response.ok) {
//     throw new Error('Turnstile service unavailable')
//   }

//   const result = await response.json()

//   if (!result.success) {
//     return false
//   }

//   const allowedHostnames = (
//     process.env.CONTACT_ALLOWED_HOSTNAMES || ''
//   )
//     .split(',')
//     .map(value => value.trim())
//     .filter(Boolean)

//   if (!allowedHostnames.includes(result.hostname)) {
//     return false
//   }

//   if (result.action !== 'contact') {
//     return false
//   }

//   return true
// }
async function verifyTurnstile(token, ip) {
  const response = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: token,
        remoteip: ip,
      }),
      signal: AbortSignal.timeout(8000),
    }
  )

  if (!response.ok) throw new Error('Turnstile service unavailable')

  const result = await response.json()
  console.log('Turnstile result:', JSON.stringify(result))

  if (!result.success) {
    return { ok: false, reason: 'cf-failed: ' + (result['error-codes'] || []).join(',') }
  }

  const allowedHostnames = (process.env.CONTACT_ALLOWED_HOSTNAMES || '')
    .split(',').map(v => v.trim()).filter(Boolean)

  if (!allowedHostnames.includes(result.hostname)) {
    return { ok: false, reason: `hostname: got "${result.hostname}", allowed [${allowedHostnames.join('|')}]` }
  }

  if (result.action !== 'contact') {
    return { ok: false, reason: `action: got "${result.action}"` }
  }

  return { ok: true }
}

// =====================================
// 4. VALIDASI INPUT
// =====================================

function validateInput(data) {
  const name = String(data.name || '').trim()
  const email = String(data.email || '').trim()
  const message = String(data.message || '').trim()

  if (!name || !email || !message) {
    return null
  }

  if (name.length > 100) return null
  if (email.length > 254) return null
  if (message.length < 10 || message.length > 600) {
    return null
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return null
  }

  return { name, email, message }
}

// =====================================
// 5. SIMPAN KE GOOGLE SHEETS
// =====================================

async function saveToGoogleSheets(data) {
  const sheets = getSheetsClient()

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: "'Portofolio-message'!A:D",
    valueInputOption: 'RAW',
    insertDataOption: 'INSERT_ROWS',
    requestBody: {
      values: [[
        new Date().toISOString(),
        data.name,
        data.email,
        data.message,
      ]],
    },
  })
}

// =====================================
// 6. MAIN API HANDLER
// =====================================

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    })
  }

  try {
    // Periksa ukuran request
    const contentLength = Number(
      req.headers['content-length'] || 0
    )

    if (contentLength > 10000) {
      return res.status(413).json({
        success: false,
        message: 'Request too large',
      })
    }

    // Periksa origin
    const origin = req.headers.origin

    const allowedOrigins = (
      process.env.CONTACT_ALLOWED_ORIGINS || ''
    )
      .split(',')
      .map(value => value.trim())
      .filter(Boolean)

    if (!origin || !allowedOrigins.includes(origin)) {
      return res.status(403).json({
        success: false,
        message: 'Origin not allowed',
      })
    }

    const body = typeof req.body === 'string'
      ? JSON.parse(req.body)
      : req.body

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request',
      })
    }

    // Honeypot: bot sederhana akan mengisi field ini
    if (body.website) {
      return res.status(200).json({
        success: true,
        message: 'Message received',
      })
    }

    // Ambil IP dari header yang diteruskan Vercel
    const ip = req.headers['x-real-ip'] ||
      req.headers['x-forwarded-for']
        ?.split(',')[0]
        ?.trim()

    if (!ip) {
      return res.status(400).json({
        success: false,
        message: 'Unable to identify request',
      })
    }

    // Rate limiting
    const { success: allowed } = await ratelimit.limit(ip)

    if (!allowed) {
      return res.status(429).json({
        success: false,
        message: 'Too many requests. Try again later.',
      })
    }

    // Validasi input
    const data = validateInput(body)

    if (!data) {
      return res.status(400).json({
        success: false,
        message: 'Invalid form data',
      })
    }

    // Validasi Turnstile
    if (
      typeof body.turnstileToken !== 'string' ||
      body.turnstileToken.length > 2048
    ) {
      return res.status(400).json({
        success: false,
        message: 'Verification required',
      })
    }

    const verified = await verifyTurnstile(
      body.turnstileToken,
      ip
    )

    // if (!verified) {
    //   return res.status(403).json({
    //     success: false,
    //     message: 'Verification failed',
    //     debug: verified.reason, 
    //   })
    // }
    if (!verified.ok) {
    console.warn('Turnstile rejected:', verified.reason) // hanya di log server
    return res.status(403).json({
        success: false,
        message: 'Verification failed',
    })
    }

    // Simpan ke Google Sheets
    await saveToGoogleSheets(data)

    return res.status(200).json({
      success: true,
      message: 'Message saved successfully',
    })

  } catch (error) {
    // Detail hanya disimpan di server log
    console.error('Contact API error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to send message. Please try again.',
    })
  }
}
