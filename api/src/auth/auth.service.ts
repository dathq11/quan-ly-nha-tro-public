import { Injectable, UnauthorizedException } from '@nestjs/common'
import { createHmac, timingSafeEqual } from 'node:crypto'

const TOKEN_TTL_MS = 8 * 60 * 60 * 1000

interface TokenPayload {
  sub: string
  exp: number
}

function base64UrlEncode(value: string) {
  return Buffer.from(value).toString('base64url')
}

function base64UrlDecode(value: string) {
  return Buffer.from(value, 'base64url').toString('utf8')
}

@Injectable()
export class AuthService {
  login(username: string, password: string) {
    if (!this.safeEqual(username, this.expectedUsername()) || !this.safeEqual(password, this.expectedPassword())) {
      throw new UnauthorizedException('Tên đăng nhập hoặc mật khẩu không đúng')
    }

    return { accessToken: this.sign({ sub: username, exp: Date.now() + TOKEN_TTL_MS }) }
  }

  verify(token: string) {
    const [payloadPart, signature] = token.split('.')
    if (!payloadPart || !signature) throw new UnauthorizedException('Token không hợp lệ')

    const expectedSignature = this.signature(payloadPart)
    if (!this.safeEqual(signature, expectedSignature)) throw new UnauthorizedException('Token không hợp lệ')

    const payload = JSON.parse(base64UrlDecode(payloadPart)) as TokenPayload
    if (!payload.exp || payload.exp < Date.now()) throw new UnauthorizedException('Phiên đăng nhập đã hết hạn')

    return payload
  }

  private sign(payload: TokenPayload) {
    const payloadPart = base64UrlEncode(JSON.stringify(payload))
    return `${payloadPart}.${this.signature(payloadPart)}`
  }

  private signature(payloadPart: string) {
    return createHmac('sha256', this.secret()).update(payloadPart).digest('base64url')
  }

  private expectedUsername() {
    return this.requiredEnv('AUTH_USERNAME')
  }

  private expectedPassword() {
    return this.requiredEnv('AUTH_PASSWORD')
  }

  private secret() {
    return this.requiredEnv('AUTH_SECRET')
  }

  private requiredEnv(name: 'AUTH_USERNAME' | 'AUTH_PASSWORD' | 'AUTH_SECRET') {
    const value = process.env[name]
    if (!value) throw new Error(`${name} is required`)
    return value
  }

  private safeEqual(a: string, b: string) {
    const left = Buffer.from(a)
    const right = Buffer.from(b)
    return left.length === right.length && timingSafeEqual(left, right)
  }
}
