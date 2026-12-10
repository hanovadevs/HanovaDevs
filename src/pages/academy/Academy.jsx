import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/shared/SEO'
import { academyDescription, academyFaqs, academyName, academyPath, academyTracks, courses, filterCourses } from '../../data/academy/index.js'
import { academyHeroImage, academyLabel, academyShortName } from '../../data/academy/identity.js'
import { academyCollection, academyCrumbs, academyImage, academyOrg } from './academySeo.js'
import AcademyEnquiry from './AcademyEnquiry.jsx'
import useInteractive from './useInteractive.js'
import useAcademyAnchor from './useAcademyAnchor.js'
import './Academy.css'

const method = [
  ['Discover', 'Choose one workplace problem. Agree on a baseline and who owns the process.'],
  ['Train', 'Learn from a technology practitioner and someone who understands the industry.'],
  ['Apply', 'Build a working prototype with sample data, then test the normal path and an exception.'],
  ['Measure', 'Check the work against the assessment rubric and compare the pilot with the baseline.'],
  ['Support', 'Review what changed after 30 days and identify what still needs attention.'],
]

const formats = [
  ['Masterclasses', 'One-day group format', 'See how AI, automation and reporting can support everyday work. Group exercises help you map an action plan before committing to a longer lab.'],
  ['Professional skills labs', '2–4 days in this catalogue', 'Work through six modules in a supervised lab. Build a usable workflow, dashboard or process and demonstrate it in a capstone.'],
  ['Corporate training', 'Tailored to your department', 'Choose a real process, train the people who own it, and plan a controlled pilot. Discuss an on-site program or a longer transformation engagement.'],
]

const partnerTypes = [
  ['Industry & employers', 'Co-design realistic cases, nominate domain trainers, or host a team cohort.'],
  ['Institutes & venues', 'Explore training space, labs, local delivery and facilitator support.'],
  ['Trade bodies & technology providers', 'Explore employer introductions, co-hosted workshops or safe practice environments.'],
]

function AcademyVisual() {
  return <figure className="hiwa-workshop">
    <img src={academyHeroImage} srcSet={`/academy/hiwa-workshop-480.webp 480w, /academy/hiwa-workshop-800.webp 800w, ${academyHeroImage} 1120w`}
      sizes="(max-width: 540px) calc(100vw - 32px), (max-width: 760px) 480px, (max-width: 1280px) 37vw, 430px"
      width="1120" height="1400" alt="Illustration of a facilitator guiding two professionals through a laptop exercise in a training room" fetchPriority="high" />
    <span className="hiwa-workshop__mark" aria-hidden="true">{academyShortName}</span>
  </figure>
}

export function CourseCard({ course, heading: Heading = 'h3' }) {
  return <li><article className={`hiwa-card hiwa-card--${course.track}`}>
    <header className="hiwa-card__head">
      <img className="hiwa-card__art" src={`/academy/courses/${course.slug}.webp`} width="480" height="480" alt="" loading="lazy" decoding="async" />
      <div className="hiwa-card__heading">
        <div className="hiwa-card__index"><span>{course.focus}</span><span>{course.id}</span></div>
        <Heading>{course.title}</Heading>
        <p className="hiwa-card__duration">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          {course.days} days · {course.hours} hours
        </p>
      </div>
    </header>
    <div className="hiwa-card__body">
      <p>{course.concept}</p>
      <dl className="hiwa-card__details">
        <div className="hiwa-card__outcome"><dt>What you’ll build</dt><dd>{course.result}</dd></div>
        <div className="hiwa-card__audience"><dt>Who it’s for</dt><dd>{course.audience}</dd></div>
      </dl>
    </div>
    <footer className="hiwa-card__foot">
      <span className="hiwa-card__status">Upcoming</span>
      <Link className="hiwa-card__link" to={course.path} aria-label={`View ${course.title} curriculum`}>View curriculum <span aria-hidden="true">↗</span></Link>
    </footer>
  </article></li>
}

function Catalogue() {
  const interactive = useInteractive()
  const search = useRef(null)
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState('')
  const [duration, setDuration] = useState('')
  const results = filterCourses(query, track, duration)
  const reset = () => { setQuery(''); setTrack(''); setDuration(''); search.current?.focus() }
  return <section className="hiwa-section hiwa-catalogue" id="programs" aria-labelledby="programs-title">
    <div className="container">
      <div className="hiwa-section-head"><p className="hiwa-kicker">The program library</p><h2 id="programs-title">Find training for the work you do.</h2><p>Compare the time commitment, who it’s for and what you’ll build. All programs are upcoming.</p></div>
      <div className="hiwa-filters" role="search" aria-label="Find a training program" hidden={!interactive}>
        <label>Search programs<input ref={search} type="search" placeholder="Try Power BI, accounting, or clinic" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <label>Track<select value={track} onChange={event => setTrack(event.target.value)}>
          <option value="">All tracks</option>{Object.entries(academyTracks).map(([key, group]) => <option key={key} value={key}>{group.title}</option>)}
        </select></label>
        <label>Duration<select value={duration} onChange={event => setDuration(event.target.value)}>
          <option value="">Any duration</option>{[2, 3, 4].map(days => <option key={days} value={days}>{days} days</option>)}
        </select></label>
      </div>
      <div className="hiwa-results"><p role="status">{results.length} of {courses.length} programs</p>{(query || track || duration) && <button type="button" onClick={reset}>Clear filters</button>}</div>
      {!results.length && <div className="hiwa-empty"><h3>No matching programs</h3><p>Try a broader term, such as reporting or inventory, or clear your filters to see all programs.</p></div>}
      {Object.entries(academyTracks).map(([key, group]) => {
        const matches = results.filter(course => course.track === key)
        return matches.length > 0 && <section className="hiwa-track" key={key} aria-labelledby={`hiwa-track-${key}`}>
          <div className="hiwa-track__head"><h3 id={`hiwa-track-${key}`}>{group.title}</h3><p>{group.description}</p></div>
          <ul className="hiwa-cards" role="list">{matches.map(course => <CourseCard key={course.slug} course={course} heading="h4" />)}</ul>
        </section>
      })}
    </div>
  </section>
}

export default function Academy() {
  useAcademyAnchor()
  const [kind, setKind] = useState('individual')
  return <div className="hiwa">
    <SEO title={academyLabel} description={academyDescription} url={academyPath}
      image={academyImage} imageAlt="Hanova Industry & Workforce Academy: professional training in Pakistan"
      pageType="CollectionPage" mainEntity={{ '@id': academyCollection['@id'] }} schemaMarkup={[academyOrg, academyCollection]} breadcrumbs={academyCrumbs} faqList={academyFaqs} />
    <header className="hiwa-hero">
      <div className="container hiwa-hero__grid">
        <div>
          <p className="hiwa-kicker">A division of HanovaDevs · Pakistan</p>
          <h1>{academyName}</h1>
          <p className="hiwa-lede">Practical technology training for the work you already do.</p>
          <p>{academyShortName} is HanovaDevs’ workforce training division in Pakistan. Explore hands-on labs in AI, automation and industry tools for individuals and teams.</p>
          <div className="hiwa-actions"><a className="btn btn-primary" href="#programs">Explore {courses.length} programs <span aria-hidden="true">↓</span></a><a className="hiwa-inline" href="#corporate">Training for teams <span aria-hidden="true">↗</span></a></div>
        </div>
        <AcademyVisual />
      </div>
    </header>
    <nav className="hiwa-jumps" aria-label="Academy sections"><div className="container"><a href="#programs">Programs</a><a href="#how-it-works">How it works</a><a href="#corporate">Corporate training</a><a href="#partnerships">Partnerships</a><a href="#academy-faq">FAQs</a></div></nav>
    <Catalogue />
    <section className="hiwa-section hiwa-method" id="how-it-works" aria-labelledby="hiwa-method-title">
      <div className="container">
        <div className="hiwa-section-head"><p className="hiwa-kicker">How learning transfers to work</p><h2 id="hiwa-method-title">Start with a real problem. Leave with something tested.</h2><p>The academy helps professionals improve the work they’re already responsible for. You’ll practise in a safe environment, document your decisions and leave with a plan to apply the work.</p></div>
        <ol className="hiwa-method__list">{method.map(([name, description]) => <li key={name}><h3>{name}</h3><p>{description}</p></li>)}</ol>
        <div className="hiwa-details-grid">
          <div><h3>Two kinds of expertise</h3><p>The delivery model pairs a domain specialist with a technology practitioner. Trainer selection calls for relevant experience, work samples, reference checks and a practical teaching demonstration.</p></div>
          <div><h3>Completion depends on the work</h3><p>Learners submit lab evidence and a capstone, then explain how they tested and would hand over the result. Hanova completion is based on attendance, assessment and safe practice; it is not external accreditation.</p></div>
        </div>
      </div>
    </section>
    <section className="hiwa-section" id="corporate" aria-labelledby="hiwa-corporate-title">
      <div className="container">
        <div className="hiwa-section-head"><p className="hiwa-kicker">Delivery formats</p><h2 id="hiwa-corporate-title">Train one person or a whole department.</h2><p>For companies, we can discuss training tailored to your roles, tools and workflow. Software implementation is scoped separately, and you can keep your own technology provider.</p></div>
        <div className="hiwa-format-grid">{formats.map(([name, duration, description]) => <article key={name}><p className="hiwa-kicker">{duration}</p><h3>{name}</h3><p>{description}</p></article>)}</div>
        <a href="#training-enquiry" className="btn btn-primary" onClick={() => setKind('corporate')}>Discuss corporate training</a>
      </div>
    </section>
    <section className="hiwa-section hiwa-partners" id="partnerships" aria-labelledby="hiwa-partner-title">
      <div className="container hiwa-split">
        <div><p className="hiwa-kicker">Industry partnerships</p><h2 id="hiwa-partner-title">Help shape training for your sector.</h2><p>We welcome conversations with organizations that can contribute real operating expertise, accessible training spaces or tools for safe practice.</p><a className="hiwa-inline" href="#training-enquiry" onClick={() => setKind('partnership')}>Propose a partnership <span aria-hidden="true">↗</span></a></div>
        <dl>{partnerTypes.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>
      </div>
    </section>
    <section className="hiwa-section" id="academy-faq" aria-labelledby="academy-faq-title"><div className="container hiwa-split">
      <div><p className="hiwa-kicker">Before you enquire</p><h2 id="academy-faq-title">Common questions</h2></div>
      <div className="hiwa-accordion">{academyFaqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><div className="hiwa-accordion__body"><p>{answer}</p></div></details>)}</div>
    </div></section>
    <AcademyEnquiry kind={kind} setKind={setKind} />
  </div>
}
