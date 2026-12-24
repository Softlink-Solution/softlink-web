import type { VercelRequest, VercelResponse } from '@vercel/node'
import { handleContactSubmission } from './contact-handler'

function safeJsonParse(raw: string): unknown {
  try {
    return JSON.parse(raw)
  } catch {
    return undefined
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const contentLength = Number(req.headers['content-length'] ?? 0)
  if (contentLength > 20_000) {
    return res.status(413).json({ ok: false, error: 'Payload too large' })
  }

  const input = typeof req.body === 'string' ? safeJsonParse(req.body) : req.body
  const result = await handleContactSubmission(input, process.env)
  return res.status(result.status).json(result.body)
}
