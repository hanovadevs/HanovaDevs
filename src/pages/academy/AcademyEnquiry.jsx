import { useState } from 'react'
import { Link } from 'react-router-dom'
import { courses, enquiryKinds } from '../../data/academy/index.js'
import { company } from '../../data/company.js'
import useInteractive from './useInteractive.js'

export default function AcademyEnquiry({ course, kind, setKind }) {
  const interactive = useInteractive()
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)
  const [draft, setDraft] = useState({ name: '', email: '', organization: '', city: '', message: '' })
  const [selectedCourse, setSelectedCourse] = useState(course?.slug ?? '')
  const update = event => setDraft(previous => ({ ...previous, [event.target.name]: event.target.value }))
  const subject = `HIWA: ${enquiryKinds[kind]}${selectedCourse ? ` — ${courses.find(item => item.slug === selectedCourse)?.title}` : ''}`
  const emailBody = Object.entries(draft).filter(([, value]) => value.trim()).map(([key, value]) => `${key}: ${value}`).join('\n')
  const emailLink = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setStatus(null)
    const fields = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/academy-enquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...draft, kind, course: selectedCourse, consent: fields.get('consent') === 'on', website: fields.get('website') ?? '' }),
      })
      const result = await response.json()
      if (response.status !== 202 || typeof result.message !== 'string') throw new Error(result.error || 'We could not send your enquiry. Use the email option below or try again.')
      setStatus({ ok: true, text: result.message })
      setDraft({ name: '', email: '', organization: '', city: '', message: '' })
    } catch (error) {
      setStatus({ ok: false, text: error instanceof SyntaxError || error instanceof TypeError
        ? 'We could not reach the form service. Your draft is still here; use the email option below or try again.' : error.message })
    } finally {
      setSending(false)
    }
  }

  return <section className="hiwa-section hiwa-enquire" id="training-enquiry" aria-labelledby="training-enquiry-title">
    <div className="container hiwa-enquire__grid">
      <div>
        <p className="hiwa-kicker">Talk to the academy</p>
        <h2 id="training-enquiry-title">What would you like to improve at work?</h2>
        <p>Tell us about your course interest, your team’s training needs, or an idea for a partnership. No dates, fees or places are confirmed by this form.</p>
        <p>Prefer email? <a href={emailLink}>Email {company.email}</a>.</p>
      </div>
      <form className="hiwa-form" method="post" action="/api/academy-enquiry" onSubmit={submit}>
        <fieldset disabled={!interactive || sending}>
          <legend className="hiwa-form__legend">Academy enquiry</legend>
          <label>Enquiry type<select name="kind" value={kind} onChange={event => { setKind(event.target.value); setStatus(null) }}>
            {Object.entries(enquiryKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select></label>
          <label>Program<select name="course" value={selectedCourse} onChange={event => setSelectedCourse(event.target.value)}>
            <option value="">Not sure yet / general enquiry</option>
            {courses.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}
          </select></label>
          <div className="hiwa-form__row">
            <label>Full name<input name="name" required autoComplete="name" maxLength={100} value={draft.name} onChange={update} /></label>
            <label>Email address<input name="email" type="email" required autoComplete="email" maxLength={254} value={draft.email} onChange={update} /></label>
          </div>
          <div className="hiwa-form__row">
            <label>Organization <small>(optional)</small><input name="organization" autoComplete="organization" maxLength={140} value={draft.organization} onChange={update} /></label>
            <label>City <small>(optional)</small><input name="city" autoComplete="address-level2" maxLength={100} value={draft.city} onChange={update} /></label>
          </div>
          <label>What would you like us to know? <small>(optional)</small><textarea name="message" rows={3} maxLength={3000} value={draft.message} onChange={update} placeholder={kind === 'corporate' ? 'Team size and the workflow you want to improve' : kind === 'partnership' ? 'Your organization and how you’d like to collaborate' : 'Your role and what you want to learn'} /></label>
          <div hidden><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <label className="hiwa-form__consent"><input type="checkbox" name="consent" required /> <span>I agree that HanovaDevs may email me about this enquiry. See our <Link to="/privacy-policy">Privacy Policy</Link>.</span></label>
          <button className="btn btn-primary" type="submit">{sending ? 'Sending…' : 'Send academy enquiry'}</button>
        </fieldset>
        {status && <p className={status.ok ? 'hiwa-form__success' : 'hiwa-form__error'} role={status.ok ? 'status' : 'alert'}>{status.text}</p>}
        <noscript><p>The form requires JavaScript. Use the email link to contact us.</p></noscript>
      </form>
    </div>
  </section>
}
