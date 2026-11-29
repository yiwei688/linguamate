// 最小可用的会话令牌：HMAC-SHA256 签名，不引第三方库。
// 令牌格式：base64url(payload).base64url(signature)
import { createHmac, timingSafeEqual } from 'node:crypto'

const SECRET = process.env.AUTH_SECRET ?? 'linguamate-dev-secret-change-me'
const TTL_MS = 7 * 24 * 60 * 60 * 1000

const b64url = (input: Buffer | string): string =>
  Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')

const fromB64url = (input: string): string =>
  Buffer.from(input.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')

function sign(payload: string): string {
  return b64url(createHmac('sha256', SECRET).update(payload).digest())
}

export function signToken(account: string): string {
  const payload = JSON.stringify({ account, exp: Date.now() + TTL_MS })
  const encoded = b64url(payload)
  return `${encoded}.${sign(encoded)}`
}

export function verifyToken(token: string): { account: string } | null {
  if (!token || !token.includes('.')) return null
  const [encoded, signature] = token.split('.')
  if (!encoded || !signature) return null

  const expected = sign(encoded)
  const a = Buffer.from(signature)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null

  try {
    const payload = JSON.parse(fromB64url(encoded)) as { account?: unknown; exp?: unknown }
    if (typeof payload.account !== 'string' || typeof payload.exp !== 'number') return null
    if (payload.exp < Date.now()) return null

    const ok = /^[A-Za-z0-9_]{2,20}$/.test(payload.account)
    return ok ? { account: payload.account } : null
  } catch {
    return null
  }
}
