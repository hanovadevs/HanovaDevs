import nodemailer from 'nodemailer'
import { company } from '../src/data/company.js'
import { enquiryKinds, getCourse } from '../src/data/academy/index.js'
import { guardAssistantRequest } from '../server/assistantRequest.js'

const validText = (value, max, required = false) => typeof value === 'string'
  && value.length <= max && (!required || value.trim().length > 0)

export default async function handler(req, res) {
  if (!guardAssistantRequest(req, res, 'academy-enquiry', 3)) return
  const { kind, course: slug, name, email, organization = '', city = '', message = '', consent, website } = req.body
  const course = getCourse(slug)
  if (website || !Object.hasOwn(enquiryKinds, kind) || (slug !== '' && !course)
    || !validText(name, 100, true) || /[\r\n]/.test(name) || !validText(email, 254, true)
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || /[\r\n]/.test(email)
    || !validText(organization, 140) || !validText(city, 100) || !validText(message, 3000) || consent !== true) {
    return res.status(400).json({ error: 'Check your enquiry details and confirm that HanovaDevs may reply by email.' })
  }
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return res.status(503).json({ error: 'The form is temporarily unavailable. Your draft is still here; use the email option below.' })
  }
  const port = Number(process.env.EMAIL_PORT || 465)
  const mail = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com', port, secure: port === 465, requireTLS: port !== 465,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
  })
  try {
    const subject = `HIWA: ${enquiryKinds[kind]}${course ? ` — ${course.title}` : ''}`
    const info = await mail.sendMail({
      from: { name: 'HanovaDevs Website', address: process.env.EMAIL_USER },
      to: company.email, replyTo: email.trim(), subject,
      text: [subject, '', `Name: ${name.trim()}`, `Email: ${email.trim()}`, `Organization: ${organization.trim() || 'Not specified'}`,
        `City: ${city.trim() || 'Not specified'}`, '', message.trim(), '', 'Visitor agreed to receive an email about this enquiry.'].join('\n'),
      disableFileAccess: true, disableUrlAccess: true,
    })
    if (!info.accepted?.some(address => String(address).toLowerCase() === company.email.toLowerCase())) throw new Error('Recipient not accepted')
    return res.status(202).json({ message: 'Your enquiry has been sent. We’ll reply by email. This does not reserve a seat or confirm a booking.' })
  } catch {
    console.warn('Academy enquiry delivery failed.')
    return res.status(502).json({ error: 'We could not send your enquiry. Your draft is still here; retry or use the email option below.' })
  } finally {
    mail.close()
  }
}
