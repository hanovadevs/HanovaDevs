import { Link } from 'react-router-dom'
import { deskCapsule } from '../../data/deskcapsule'
import './DeskCapsule.css'

export function Screen({ shot, priority = false, sizes = '(max-width: 760px) 90vw, 55vw' }) {
  return <img
    src={shot.src} srcSet={`${shot.small} 720w, ${shot.src} ${shot.width}w`} sizes={sizes}
    alt={shot.alt} width={shot.width} height={shot.height}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async"
  />
}

export function Arrow({ down = false }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
    {down ? <path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4" /> : <path d="M3 12h17m-7-7 7 7-7 7" />}
  </svg>
}

export default function DeskCapsuleListing() {
  const { path, icon, screenshots } = deskCapsule
  return <section className="dc dc-listing" id="deskcapsule" aria-labelledby="dc-listing-title">
    <div className="container dc-listing__layout">
      <div>
        <p className="dc-lockup"><img src={icon} width="36" height="36" alt="" /> Windows 11 preview</p>
        <h2 id="dc-listing-title">DeskCapsule</h2>
        <p>Save your Windows workspace as a reusable capsule. Bring back selected apps, project resources and window layouts without setting everything up again.</p>
        <div className="dc-actions">
          <Link className="dc-button" to={path}>Explore DeskCapsule <Arrow /></Link>
        </div>
      </div>
      <Link className="dc-screen dc-screen--linked" to={path} aria-label="Explore the DeskCapsule workspace manager">
        <Screen shot={screenshots.library} />
      </Link>
    </div>
  </section>
}
