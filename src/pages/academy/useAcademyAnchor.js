import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Restore anchors when a lazy academy route mounts after the browser's initial fragment scroll.
export default function useAcademyAnchor() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!/^#[a-z-]+$/.test(hash)) return undefined
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
}
