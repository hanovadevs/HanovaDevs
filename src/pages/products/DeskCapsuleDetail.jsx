import { Link } from 'react-router-dom'
import SEO from '../../components/shared/SEO'
import { deskCapsule, deskCapsuleFaq } from '../../data/deskcapsule'
import { canonicalUrl } from '../../lib/seo'
import { Arrow, Screen } from './DeskCapsuleListing'
import './DeskCapsule.css'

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

const steps = [
  { title: 'Capture or build', body: 'Pick apps from the windows you already have open, or start with the manual builder. Add the files, folders and links you want close at hand.' },
  { title: 'Arrange and save', body: 'Keep the layout you captured, or switch to a grid, columns, rows or a focus layout. Name the capsule and find it later in your library.' },
  { title: 'Review and restore', body: 'Check the apps, resource paths and destination display, then approve the restore. Restore history shows each result and lets you review a retry.' },
]

export default function DeskCapsuleDetail() {
  return <div className="dc dc-detail">
    <SEO title="DeskCapsule for Windows | Workspace Manager" description={description} url={path}
      image={screenshots.library.src} imageAlt={screenshots.library.alt} modifiedAt={modifiedAt}
      schemaMarkup={productSchema} mainEntity={appRef} faqList={deskCapsuleFaq}
      breadcrumbs={[{ name: 'Home', item: '/' }, { name: 'Products', item: '/products' }, { name, item: path }]} />

    <section className="dc-hero" aria-labelledby="dc-title">
      <div className="container">
        <Link className="dc-back" to="/products"><span aria-hidden="true">←</span> All HanovaDevs products</Link>
        <div className="dc-hero__layout">
          <div className="dc-hero__copy">
            <p className="dc-lockup"><img src={icon} width="44" height="44" alt="" /> Windows workspace manager</p>
            <h1 id="dc-title">DeskCapsule<span>.</span></h1>
            <p className="dc-tagline">Pick up where you left off.</p>
            <p>DeskCapsule by HanovaDevs saves selected Windows apps, project files, links and window layouts as a reusable workspace. Open the same setup when you’re ready to work again.</p>
            <div className="dc-actions">
              <a className="dc-button" href="#download">Download for Windows <Arrow down /></a>
              <a className="dc-link" href="#how-it-works">See how it works</a>
            </div>
            <p className="dc-platform">Windows 11 x64 <span aria-hidden="true">·</span> Preview release</p>
          </div>
          <figure className="dc-hero__figure">
            <div className="dc-screen"><Screen shot={screenshots.library} priority sizes="(max-width: 760px) 90vw, (max-width: 1280px) 50vw, 710px" /></div>
            <figcaption>The capsule library: save different setups and choose which one to restore.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section className="dc-section dc-workflow" id="how-it-works" aria-labelledby="dc-workflow-title">
      <div className="container">
        <p className="dc-kicker">How it works</p>
        <h2 id="dc-workflow-title">Give each kind of work its own setup.</h2>
        <p className="dc-intro">Try it with File Explorer and Notepad: arrange both windows, save them as a capsule, then review how they’ll reopen.</p>
        <div className="dc-workflow__layout">
          <ol className="dc-steps">
            {steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}
          </ol>
          <figure>
            <div className="dc-screen"><Screen shot={screenshots.capture} /></div>
            <figcaption>Capture desktop lets you choose what to save instead of grabbing every open window.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section className="dc-section dc-share" aria-labelledby="dc-share-title">
      <div className="container dc-share__layout">
        <div>
          <p className="dc-kicker">Portable workspaces</p>
          <h2 id="dc-share-title">Share the setup, not your whole desktop.</h2>
          <p>Send a <code>.deskcapsule</code> package to a teammate, student or another PC. Export the recipe with optional copies of selected files. The recipient inspects it first and chooses separately whether to restore it.</p>
          <dl className="dc-pairs">
            <div><dt>What can travel</dt><dd>App references, selected links, window positions and eligible files you choose to include.</dd></div>
            <div><dt>What stays behind</dt><dd>Installed apps, sign-ins, browser sessions and unsaved edits. The receiving PC may need its own apps or new file paths.</dd></div>
          </dl>
        </div>
        <figure>
          <div className="dc-screen"><Screen shot={screenshots.import} /></div>
          <figcaption>Import starts with inspection. Nothing opens automatically when you import a capsule.</figcaption>
        </figure>
      </div>
    </section>

    <section className="dc-section dc-download" id="download" aria-labelledby="dc-download-title">
      <div className="container dc-download__layout">
        <div>
          <p className="dc-kicker">Get the Windows preview</p>
          <h2 id="dc-download-title">Install DeskCapsule.</h2>
          <p>For <strong>{os}</strong>. Requires Microsoft Edge WebView2 Runtime. The MSI includes the .NET runtime and installs for the current user.</p>
          <a className="dc-button dc-button--light" href={downloadUrl}>Download on Google Drive <Arrow down /></a>
          <p className="dc-file"><code>{installer}</code> <span aria-hidden="true">·</span> About 64 MB</p>
        </div>
        <div className="dc-install">
          <h3>Your first capsule</h3>
          <ol>
            <li>Open the Drive link, select Download and save the MSI.</li>
            <li>Open the downloaded MSI and follow the installer. Only run a copy from the official link you trust.</li>
            <li>Launch DeskCapsule from the Start menu. Choose <strong>Capture desktop</strong> or <strong>Build a capsule</strong>.</li>
          </ol>
          <p><strong>Preview note:</strong> The MSI is unsigned, so Windows may show a publisher warning.</p>
        </div>
      </div>
    </section>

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
