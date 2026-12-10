import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import nodemailer from 'nodemailer'
import handler from '../../../api/academy-enquiry.js'

vi.mock('nodemailer', () => ({ default: { createTransport: vi.fn() } }))
const sendMail = vi.fn()
const close = vi.fn()
let address = 0
const valid = { kind: 'corporate', course: 'smart-factory', name: 'Test visitor', email: 'visitor@example.test', consent: true, organization: 'Example Co.' }
async function call(body = valid) {
  const res = { setHeader: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn() }
  await handler({ method: 'POST', headers: { 'x-forwarded-for': `hiwa-test-${++address}` }, body }, res)
  return res
}
beforeEach(() => {
  vi.resetAllMocks()
  vi.stubEnv('EMAIL_USER', 'website@example.test')
  vi.stubEnv('EMAIL_PASS', 'test-password')
  vi.mocked(nodemailer.createTransport).mockReturnValue({ sendMail, close })
  sendMail.mockResolvedValue({ accepted: ['contact@hanovadevs.com'] })
})
afterEach(() => vi.unstubAllEnvs())

describe('Academy enquiry delivery', () => {
  it('uses the fixed recipient and preserves the verified enquiry context', async () => {
    const res = await call({ ...valid, to: 'different@example.test' })
    expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({ to: 'contact@hanovadevs.com',
      replyTo: valid.email, subject: 'HIWA: Corporate training — Smart Factory', text: expect.stringContaining('Example Co.') }))
    expect(res.status).toHaveBeenCalledWith(202)
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining('does not reserve a seat') }))
    expect(close).toHaveBeenCalled()
  })
  it.each([{ consent: false }, { kind: 'toString' }, { course: 'other' }, { email: 'not an email' }, { website: 'spam' }, { message: 'x'.repeat(3001) }])('rejects invalid data without sending', async change => {
    expect((await call({ ...valid, ...change })).status).toHaveBeenCalledWith(400)
    expect(sendMail).not.toHaveBeenCalled()
  })
  it('reports an unavailable service without pretending to send', async () => {
    vi.stubEnv('EMAIL_PASS', '')
    expect((await call()).status).toHaveBeenCalledWith(503)
    expect(sendMail).not.toHaveBeenCalled()
  })
  it('does not report success when SMTP rejects the recipient', async () => {
    sendMail.mockResolvedValueOnce({ accepted: [] })
    expect((await call()).status).toHaveBeenCalledWith(502)
    expect(close).toHaveBeenCalled()
  })
})
