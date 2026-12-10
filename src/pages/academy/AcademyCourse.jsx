import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SEO from '../../components/shared/SEO'
import { academyName, academyPath, academyTracks, getCourse } from '../../data/academy/index.js'
import { deliveryStandard } from '../../data/academy/curricula.js'
import NotFound from '../errors/NotFound.jsx'
import AcademyEnquiry from './AcademyEnquiry.jsx'
import { CourseCard } from './Academy.jsx'
import { academyCrumbs, academyImage, academyOrg, courseSchema } from './academySeo.js'
import useInteractive from './useInteractive.js'
import useAcademyAnchor from './useAcademyAnchor.js'
import './Academy.css'

function Curriculum({ course }) {
  const interactive = useInteractive()
  const list = useRef(null)
  const toggleAll = open => list.current?.querySelectorAll('details').forEach(item => { item.open = open })
  return <section id="curriculum" className="hiwa-course-section" aria-labelledby="curriculum-title">
    <p className="hiwa-kicker">Six guided modules</p>
    <h2 id="curriculum-title">Full curriculum</h2>
    <p>{course.moduleFormat}</p>
    {course.documents?.pdf
      ? <a className="hiwa-inline" href={course.documents.pdf} download>Download course PDF <span aria-hidden="true">↓</span></a>
      : <p className="hiwa-muted">PDF downloads are not available yet. The complete syllabus is available below.</p>}
    <div className="hiwa-disclosure-actions" hidden={!interactive}><button type="button" onClick={() => toggleAll(true)}>Expand all</button><button type="button" onClick={() => toggleAll(false)}>Collapse all</button></div>
    <div className="hiwa-accordion hiwa-modules" ref={list}>
      {course.modules.map((module, index) => <details key={module.title} open={index === 0 ? true : undefined}>
        <summary><span className="hiwa-module__index">{String(index + 1).padStart(2, '0')}</span><span>{module.title}<small>{index < 3 ? 'Foundations & core skills' : 'Applied practice & integration'} · {module.duration}</small></span></summary>
        <div className="hiwa-accordion__body">
          <ol className="hiwa-topics" aria-label="Module topics">{module.topics.map((topic, offset) => <li key={topic}><span aria-hidden="true">{index + 1}.{offset + 1}</span>{topic}</li>)}</ol>
          <div className="hiwa-lab"><strong>Practical lab</strong><p>{module.lab}</p><strong>Evidence to retain</strong><p>{deliveryStandard.evidence}</p></div>
        </div>
      </details>)}
    </div>
  </section>
}

function CoursePage({ course }) {
  useAcademyAnchor()
  const [kind, setKind] = useState('individual')
  const schema = courseSchema(course)
  return <div className="hiwa hiwa-course">
    <SEO title={`${course.title} Training | HIWA Pakistan`} description={course.description} url={course.path}
      image={academyImage} imageAlt={academyName} breadcrumbs={[...academyCrumbs, { name: course.title, item: course.path }]}
      schemaMarkup={[academyOrg, schema]} mainEntity={{ '@id': schema['@id'] }} />
    <header className="hiwa-hero hiwa-course-hero">
      <div className="container">
        <nav aria-label="Breadcrumb" className="hiwa-crumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to={academyPath}>Training</Link><span aria-hidden="true">/</span><span aria-current="page">{course.title}</span></nav>
        <div className="hiwa-hero__grid hiwa-course-hero__grid">
          <div className="hiwa-course-hero__copy"><p className="hiwa-kicker">{academyTracks[course.track].title} · {course.id}</p>
            <h1>{course.title}</h1><p className="hiwa-lede">{course.description}</p>
            <div className="hiwa-actions"><a className="btn btn-primary" href="#curriculum">Read full curriculum <span aria-hidden="true">↓</span></a><a className="hiwa-inline" href="#training-enquiry" onClick={() => setKind('individual')}>Register interest <span aria-hidden="true">↗</span></a></div>
          </div>
          <div className="hiwa-course-hero__visual">
            <img src={course.image} width="480" height="480" alt="" fetchPriority="high" />
          </div>
          <aside className="hiwa-fact-sheet" aria-label="Course at a glance">
            <p className="hiwa-kicker">Course at a glance <span>Upcoming</span></p>
            <dl><div><dt>Duration</dt><dd>{course.days} days · {course.hours} teaching hours</dd></div><div><dt>Format</dt><dd>Trainer-led workplace skills lab</dd></div><div><dt>Level</dt><dd>{course.level}</dd></div><div><dt>What you’ll build</dt><dd>{course.result}</dd></div></dl>
            <p>Cohort dates, venues and fees are not yet confirmed.</p>
          </aside>
        </div>
      </div>
    </header>
    <div className="container hiwa-course-layout">
      <nav className="hiwa-course-nav" aria-label="Course sections">
        <p className="hiwa-kicker">On this page</p>
        <div><a href="#course-overview">Overview</a><a href="#course-outcomes">Learning outcomes</a><a href="#curriculum">Curriculum</a><a href="#delivery">Tools & trainer requirements</a><a href="#assessment">Capstone & assessment</a><a href="#adoption">Workplace adoption</a><a href="#related-programs">Related programs</a></div>
      </nav>
      <div className="hiwa-course-content">
        <section id="course-overview" className="hiwa-course-section" aria-labelledby="course-overview-title">
          <p className="hiwa-kicker">Purpose and entry requirements</p><h2 id="course-overview-title">Who this program is for</h2><p className="hiwa-course-intro">{course.concept}</p>
          <dl className="hiwa-course-defs"><div><dt>Audience</dt><dd>{course.audience}</dd></div><div><dt>Prerequisites</dt><dd>{course.prerequisites}</dd></div><div><dt>Contact hours</dt><dd>{course.duration}</dd></div><div><dt>Recommended cohort</dt><dd>{deliveryStandard.cohort}</dd></div></dl>
        </section>
        <section id="course-outcomes" className="hiwa-course-section" aria-labelledby="course-outcomes-title">
          <p className="hiwa-kicker">What you’ll be able to do</p><h2 id="course-outcomes-title">Learning outcomes</h2>
          <ol className="hiwa-outcomes">{course.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ol>
        </section>
        <Curriculum course={course} />
        <section id="delivery" className="hiwa-course-section" aria-labelledby="delivery-title">
          <p className="hiwa-kicker">Delivery and safe practice</p><h2 id="delivery-title">Tools and trainer requirements</h2>
          <dl className="hiwa-course-defs"><div><dt>Tools and accounts</dt><dd>{course.tools}</dd></div><div><dt>Trainer qualifications</dt><dd>{course.trainer}</dd></div><div><dt>Lab safety</dt><dd>{deliveryStandard.labSafety}</dd></div><div><dt>Masterclass alternative</dt><dd>{deliveryStandard.masterclass}</dd></div></dl>
        </section>
        <section id="assessment" className="hiwa-course-section" aria-labelledby="assessment-title">
          <p className="hiwa-kicker">Show what you can do</p><h2 id="assessment-title">Capstone and assessment</h2>
          <div className="hiwa-lab hiwa-capstone"><h3>Workplace case</h3><p>{course.workplaceCase}</p><h3>Required deliverables</h3><p>{course.deliverables}</p></div>
          <table className="hiwa-rubric"><caption>Assessment rubric</caption><thead><tr><th scope="col">Criterion and evidence</th><th scope="col">Weight</th></tr></thead><tbody>
            {deliveryStandard.assessment.map(item => <tr key={item.criterion}><th scope="row"><strong>{item.criterion}</strong><span>{item.evidence}</span></th><td>{item.weight}</td></tr>)}
          </tbody></table>
          <h3>Hanova completion requirements</h3><p>{deliveryStandard.completion}</p>
        </section>
        <section id="adoption" className="hiwa-course-section" aria-labelledby="adoption-title">
          <p className="hiwa-kicker">After the lab</p><h2 id="adoption-title">30-day workplace adoption</h2>
          <p>{deliveryStandard.adoption}</p><p><strong>Suggested measures:</strong> {course.measures}</p>
          <details className="hiwa-benchmarks"><summary>Market syllabus benchmarks</summary><p>Hanova developed this curriculum with reference to these public course outlines and learning materials. No affiliation, endorsement or credential equivalence is implied.</p>
            <ul>{course.benchmarks.map(({ name, url }) => <li key={url}><a href={url}>{name} <span aria-hidden="true">↗</span></a></li>)}</ul>
          </details>
        </section>
      </div>
    </div>
    <section className="hiwa-section hiwa-catalogue" id="related-programs" aria-labelledby="related-title"><div className="container">
      <div className="hiwa-section-head"><p className="hiwa-kicker">Build on this program</p><h2 id="related-title">Related training</h2><Link className="hiwa-inline" to={academyPath}>Browse all programs <span aria-hidden="true">↗</span></Link></div>
      <ul className="hiwa-cards" role="list">{course.related.map(slug => <CourseCard key={slug} course={getCourse(slug)} />)}</ul>
    </div></section>
    <div className="hiwa-team-cta"><div className="container"><p>Planning training for a team?</p><a className="hiwa-inline" href="#training-enquiry" onClick={() => setKind('corporate')}>Enquire about corporate delivery <span aria-hidden="true">↗</span></a></div></div>
    <AcademyEnquiry course={course} kind={kind} setKind={setKind} />
  </div>
}

export default function AcademyCourse() {
  const { slug } = useParams()
  const course = getCourse(slug)
  return course ? <CoursePage key={course.slug} course={course} /> : <NotFound />
}
