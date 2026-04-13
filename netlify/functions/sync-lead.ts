import { google } from 'googleapis'
import type { Handler } from '@netlify/functions'

type LeadPayload = {
  created_at: string
  inquiry_type: 'study_promo_consult'
  formData: Record<string, string | boolean>
}

const SHEET_TITLE = '상담신청'
const HEADERS = [
  '접수일시',
  '원장 성함',
  '연락처',
  '학원명',
  '지역',
  '관심 사이즈',
  '설치 형태',
  '메시지',
  '개인정보 동의',
  '유입 URL',
  '리퍼러',
  'UTM Source',
  'UTM Medium',
  'UTM Campaign',
  'UTM Content',
]

function getEnv(name: string, fallback = '') {
  return process.env[name] ?? fallback
}

function resolveCreatedAt(payload: LeadPayload) {
  const base = payload.created_at ? new Date(payload.created_at) : new Date()
  const safe = Number.isNaN(base.getTime()) ? new Date() : base
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(safe)
}

function toRow(payload: LeadPayload) {
  const f = payload.formData
  return [
    resolveCreatedAt(payload),
    String(f.name ?? ''),
    String(f.phone ?? ''),
    String(f.academyName ?? ''),
    String(f.region ?? ''),
    String(f.interestInch ?? ''),
    String(f.installType ?? ''),
    String(f.message ?? ''),
    String(f.agree ?? ''),
    String(f.entry_url ?? ''),
    String(f.referrer ?? ''),
    String(f.utm_source ?? ''),
    String(f.utm_medium ?? ''),
    String(f.utm_campaign ?? ''),
    String(f.utm_content ?? ''),
  ]
}

function toRange(title: string, range = 'A:Z') {
  return `'${title.replace(/'/g, "''")}'!${range}`
}

async function ensureSheet(params: {
  sheets: ReturnType<typeof google.sheets>
  spreadsheetId: string
}) {
  const { sheets, spreadsheetId } = params
  const meta = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: 'sheets.properties.title',
  })
  const exists = meta.data.sheets?.some((s) => s.properties?.title === SHEET_TITLE)
  if (!exists) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [{ addSheet: { properties: { title: SHEET_TITLE } } }],
      },
    })
  }
  const headerRange = toRange(SHEET_TITLE, '1:1')
  const headerResponse = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: headerRange,
  })
  const hasHeader = Boolean(headerResponse.data.values?.[0]?.length)
  if (!hasHeader) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: headerRange,
      valueInputOption: 'USER_ENTERED',
      requestBody: { values: [HEADERS] },
    })
  }
}

async function appendToSheet(payload: LeadPayload) {
  const clientEmail = getEnv('GOOGLE_SERVICE_ACCOUNT_EMAIL')
  const privateKeyRaw = getEnv('GOOGLE_PRIVATE_KEY')
  const spreadsheetId = getEnv('STUDY_PROMO_SHEET_ID', '1bccC9YMopkU5BbuFYI3exmxWUp1aI92b_lJ271r3o6Y')

  if (!clientEmail || !privateKeyRaw) throw new Error('google service account env is missing')

  const privateKey = privateKeyRaw.replace(/^"|"$/g, '').replace(/\\n/g, '\n')
  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })
  const sheets = google.sheets({ version: 'v4', auth })

  await ensureSheet({ sheets, spreadsheetId })
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: toRange(SHEET_TITLE),
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values: [toRow(payload)] },
  })
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, message: 'Method not allowed' }),
    }
  }
  try {
    const payload = JSON.parse(event.body ?? '{}') as LeadPayload
    await appendToSheet(payload)
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: true }),
    }
  } catch (error) {
    console.error('[sync-lead] failed', {
      message: error instanceof Error ? error.message : 'unknown',
    })
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: false,
        message: error instanceof Error ? error.message : 'unknown',
      }),
    }
  }
}
