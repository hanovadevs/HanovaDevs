import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/shared/SEO'
import { deskCapsule, deskCapsuleFaq } from '../../data/deskcapsule'
import { canonicalUrl } from '../../lib/seo'
import { Arrow, Screen } from './DeskCapsuleListing'
import './DeskCapsule.css'
import './DeskCapsuleLaunch.css'

const { name, path, description, modifiedAt, downloadUrl, os, installer, screenshots, icon, features } = deskCapsule
const appUrl = canonicalUrl(path)
const appRef = { '@id': `${appUrl}#app` }
const productSchema = {
  '@type': 'SoftwareApplication',
  ...appRef,
  name,
  alternateName: 'Desk Capsule',
  description,
  url: appUrl,
  operatingSystem: os,
  softwareRequirements: 'Microsoft Edge WebView2 Runtime',
  applicationCategory: 'UtilitiesApplication',
  applicationSubCategory: 'Windows workspace manager',
  installUrl: downloadUrl,
  image: new URL(icon, appUrl).href,
  screenshot: Object.values(screenshots).map(shot => new URL(shot.src, appUrl).href),
  featureList: features,
  publisher: { '@id': `${canonicalUrl('/')}#organization` },
  mainEntityOfPage: { '@id': `${appUrl}#webpage` },
}

const details = { src: '/products/deskcapsule/details.webp', small: '/products/deskcapsule/details-720.webp', width: 1600, height: 1018, alt: 'Actual capsule detail screen with a window layout, application checks and the Restore action' }
const steps = [
  { title: 'Capture', cue: 'Choose what to include', headline: 'Start with the windows you need.', body: 'Pick apps from your open windows or start with the manual builder. Add the files, folders and links you want to reopen.', shot: screenshots.capture, layout: ['Apps', 'Files', 'Links'] },
  { title: 'Arrange & save', cue: 'Give the layout a name', headline: 'Save a setup you can find again.', body: 'Keep the captured layout or choose a grid, columns, rows or a focus layout. Name the capsule to save it in your library.', shot: screenshots.library, layout: ['Editor', 'Browser', 'Notes'] },
  { title: 'Review & restore', cue: 'Check before reopening', headline: 'Review what will open.', body: 'Check the apps, file paths and destination display before you approve. Restore history shows each result and lets you review a retry.', shot: details, layout: ['Apps', 'Paths', 'Display'] },
]
const sections = [['overview', 'Overview'], ['how-it-works', 'How it works'], ['sharing', 'Sharing'], ['download', 'Download']]
const useCases = [
  ['Development', 'Editor, browser and project folder.', ['Code', 'Docs', 'Files']],
  ['Study', 'Reading, research and notes.', ['Reading', 'Search', 'Notes']],
  ['Client work', 'Deliverables, documents and web tools.', ['Project', 'Web', 'Files']],
]

function LayoutDiagram({ labels }) {
  return <div className="dc-diagram" aria-hidden="true">{labels.map(label => <span key={label}>{label}</span>)}</div>
}

function ProductNav() {
  const [active, setActive] = useState('overview')
  const nav = useRef(null)
  useEffect(() => {
    const update = () => {
      const edge = nav.current.getBoundingClientRect().bottom + 40
      let current = 'overview'
      for (const [id] of sections) {
        if (document.getElementById(id).getBoundingClientRect().top <= edge) current = id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <nav ref={nav} className="dc-product-nav" aria-label="DeskCapsule sections">
    <div className="container">
      <a className="dc-product-brand" href="#overview"><img src={icon} width="32" height="32" alt="" />DeskCapsule</a>
      <div className="dc-product-links">{sections.map(([id, label]) =>
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
      )}</div>
    </div>
  </nav>
}

function Walkthrough() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef([])
  function handleKey(event, index) {
    const keys = { ArrowRight: (index + 1) % steps.length, ArrowLeft: (index + steps.length - 1) % steps.length, Home: 0, End: steps.length - 1 }
    if (!Object.hasOwn(keys, event.key)) return
    event.preventDefault()
    setSelected(keys[event.key])
    tabs.current[keys[event.key]].focus()
  }
  return <>
    <div className="dc-tabs" role="tablist" aria-label="Workspace walkthrough">
      {steps.map((step, index) => <button key={step.title} type="button" role="tab"
        id={`dc-step-${index}`} aria-controls={`dc-panel-${index}`} aria-selected={selected === index}
        tabIndex={selected === index ? 0 : -1} ref={node => { tabs.current[index] = node }}
        onClick={() => setSelected(index)} onKeyDown={event => handleKey(event, index)}>
        <span aria-hidden="true">0{index + 1}</span><strong>{step.title}</strong><small>{step.cue}</small>
      </button>)}
    </div>
    {steps.map((step, index) => <div key={step.title} role="tabpanel" id={`dc-panel-${index}`}
      aria-labelledby={`dc-step-${index}`} tabIndex={0} hidden={selected !== index} className="dc-demo">
      <figure><div className="dc-screen"><Screen shot={step.shot} sizes="(max-width: 760px) 94vw, 65vw" /></div></figure>
      <div className="dc-demo-note">
        <h3>{step.headline}</h3><p>{step.body}</p><LayoutDiagram labels={step.layout} />
        <p className="dc-example-label">Illustrative workspace layout</p>
      </div>
    </div>)}
  </>
}

export default function DeskCapsuleDetail() {
  return <div className="dc dc-detail">
    <SEO title="DeskCapsule for Windows | Workspace Manager" description={description} url={path}
      image={screenshots.library.src} imageAlt={screenshots.library.alt} modifiedAt={modifiedAt}
      schemaMarkup={productSchema} mainEntity={appRef} faqList={deskCapsuleFaq}
      breadcrumbs={[{ name: 'Home', item: '/' }, { name: 'Products', item: '/products' }, { name, item: path }]} />

    <ProductNav />
    <section id="overview" className="dc-hero" aria-labelledby="dc-title">
      <div className="container">
        <div className="dc-hero__layout">
          <div className="dc-hero__copy">
            <p className="dc-kicker">DeskCapsule · Windows workspace manager</p>
            <h1 id="dc-title">Leave work.<br /><em>Return to it.</em></h1>
            <p>Save selected Windows apps, files, links and window layouts as a workspace you can reopen.</p>
            <div className="dc-actions">
              <a className="dc-button" href="#download">Download for Windows <Arrow down /></a>
              <a className="dc-link" href="#how-it-works">See how it works</a>
            </div>
            <p className="dc-platform">Windows 11 x64 <span aria-hidden="true">·</span> Preview release</p>
          </div>
          <figure className="dc-hero__figure">
            <div className="dc-screen"><Screen shot={screenshots.library} priority sizes="(max-width: 760px) 90vw, (max-width: 1280px) 50vw, 710px" /></div>
            <a className="dc-restore-card" href="#dc-step-2" aria-label="See how Restore works" onClick={event => {
              const tab = document.getElementById('dc-step-2')
              if (!tab) return
              event.preventDefault()
              tab.click()
              tab.focus({ preventScroll: true })
              window.location.hash = 'how-it-works'
            }}><img src="/products/deskcapsule/capsule-card.webp" width="478" height="430" alt="Enlarged DeskCapsule library card with its Restore button" /></a>
          </figure>
        </div>
      </div>
    </section>
    <section className="dc-summary" aria-label="About DeskCapsule">
      <div className="container"><h2>One capsule. One workspace.</h2><p>DeskCapsule by HanovaDevs remembers the setup you choose, so you can get back to a project without rebuilding your desktop.</p></div>
    </section>

    <section className="dc-section dc-workflow" id="how-it-works" aria-labelledby="dc-workflow-title">
      <div className="container">
        <p className="dc-kicker">How it works</p>
        <h2 id="dc-workflow-title">Give every kind of work its own space.</h2>
        <p className="dc-intro">Try it with File Explorer and Notepad: arrange both windows, save them as a capsule, then review how they’ll reopen.</p>
        <Walkthrough />
        <div className="dc-use-cases"><h3>Make a capsule for each context.</h3>
          {useCases.map(([title, body, layout]) => <article key={title}><LayoutDiagram labels={layout} /><div><h4>{title}</h4><p>{body}</p></div></article>)}
        </div>
      </div>
    </section>

    <section className="dc-section dc-share" id="sharing" aria-labelledby="dc-share-title">
      <div className="container dc-share__layout">
        <div>
          <p className="dc-kicker">Portable workspaces</p>
          <h2 id="dc-share-title">Take the setup, not the desktop.</h2>
          <p>Send a <code>.deskcapsule</code> package to a teammate, student or another PC. Export the recipe with optional copies of selected files. The recipient inspects it first and chooses separately whether to restore it.</p>
        </div>
        <div>
          <ol className="dc-transfer" aria-label="How a capsule moves between PCs">
            <li><strong>Export from your PC</strong><div className="dc-screen"><Screen shot={details} sizes="(max-width: 760px) 35vw, 24vw" /></div></li>
            <li className="dc-transfer-file"><img src={icon} width="40" height="40" alt="" /><code>.deskcapsule</code></li>
            <li><strong>Inspect on another PC</strong><div className="dc-screen"><Screen shot={screenshots.import} sizes="(max-width: 760px) 35vw, 24vw" /></div></li>
          </ol>
          <dl className="dc-pairs">
            <div><dt>What can travel</dt><dd>App references, selected links, window positions and eligible files you choose to include.</dd></div>
            <div><dt>What stays behind</dt><dd>Installed apps, sign-ins, browser sessions and unsaved edits. The receiving PC may need its own apps or new file paths.</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section className="dc-section dc-download" id="download" aria-labelledby="dc-download-title">
      <div className="container dc-download__layout">
        <div>
          <p className="dc-kicker">Get the Windows preview</p>
          <h2 id="dc-download-title">Ready to pick up where you left off?</h2>
          <a className="dc-button dc-button--light" href={downloadUrl}>Download Windows installer <Arrow down /></a>
          <p className="dc-file"><code>{installer}</code> <span aria-hidden="true">·</span> About 64 MB</p>
          <p>{os} · Preview release</p>
        </div>
        <div className="dc-install">
          <h3>Requirements &amp; installation</h3>
          <p>Requires Microsoft Edge WebView2 Runtime. The MSI includes the .NET runtime and installs for the current user.</p>
          <ol>
            <li>Open the installer link, select Download and save the MSI.</li>
            <li>Open the downloaded MSI and follow the installer. Only run a copy from the official link you trust.</li>
            <li>Launch DeskCapsule from the Start menu. Choose <strong>Capture desktop</strong> or <strong>Build a capsule</strong>.</li>
          </ol>
          <p><strong>Preview note:</strong> The MSI is unsigned, so Windows may show a publisher warning.</p>
        </div>
      </div>
    </section>
    <div className="container dc-catalog-return"><Link className="dc-link" to="/products">← All HanovaDevs products</Link></div>

    <section className="dc-section dc-faq" aria-labelledby="dc-faq-title">
      <div className="container dc-faq__layout">
        <div><p className="dc-kicker">Common questions</p><h2 id="dc-faq-title">Before you begin.</h2></div>
        <div>{deskCapsuleFaq.map(({ question, answer }) =>
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        )}</div>
      </div>
    </section>
  </div>
}
