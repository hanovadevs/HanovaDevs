import { journalPosts, retiredJournalSlugs } from './journal.js'
import { leadershipTeam } from './leadership.js'
import { services } from './services.js'
import { caseStudies } from './caseStudies.js'
import { projectWorkflows } from './projectWorkflows.js'
import { newsUpdatedAt } from './news.js'
import { clientStoriesUpdatedAt } from './clientStories.js'
import { servicesReviewedAt } from './serviceExperiences.js'
import { academyRoutes } from './academy/index.js'
import { deskCapsule } from './deskcapsule.js'
import { builderProgram } from './programOverview.js'

export const serviceIds = services.map(service => service.id)
export const publicRoutes = [
  '/', '/services', '/about', '/student-builder-program', ...leadershipTeam.map(member => member.profile), '/projects', '/reviews', '/products', '/products/eunoia', '/products/omnai', '/products/stepsy', '/products/mojym', '/products/mojym/how-to-use',
  deskCapsule.path, '/products/eunoia/privacy', '/contact', '/calculator', '/journal', '/research', '/news', '/stack', ...caseStudies.map(study => study.path), ...projectWorkflows.map(workflow => workflow.path),
  '/privacy-policy', '/terms-of-service', ...serviceIds.map(id => `/services/${id}`),
  ...journalPosts.map(post => `/journal/${post.slug}`),
  ...academyRoutes,
]
export const routeModifiedAt = route => {
  if (route === builderProgram.path) return builderProgram.reviewedAt
  if (route === '/products' || route === deskCapsule.path) return deskCapsule.modifiedAt
  if (route === '/' || route === '/team/noor-fatima' || academyRoutes.includes(route)) return '2026-12-10'
  if (['/projects', '/team/faizan-ahmad'].includes(route)) return '2026-12-06'
  if (route === '/about') return '2026-11-27'
  if (route.startsWith('/products/mojym')) return '2026-11-23'
  if (route === '/news') return newsUpdatedAt
  if (route === '/reviews') return clientStoriesUpdatedAt
  if (route === '/services' || route.startsWith('/services/')) return servicesReviewedAt
  if (route === '/') return '2026-11-23'
  if (route === '/projects') return '2026-11-06'
  if (route.startsWith('/projects/')) return caseStudies.find(study => study.path === route)?.modifiedAt || '2026-10-30'
  if (route.startsWith('/journal/')) return journalPosts.find(post => route === `/journal/${post.slug}`)?.modifiedAt || null
  return route === '/contact' ? '2026-10-17' : null
}
export const legacyRedirects = [
  ['/team/faizan-javed', '/team/faizan-ahmad'],
  ['/privacy', '/privacy-policy'], ['/terms', '/terms-of-service'], ['/blog', '/journal'],
  ...journalPosts.map(post => [`/blog/${post.slug}`, `/journal/${post.slug}`]),
  ...retiredJournalSlugs.flatMap(slug => [[`/journal/${slug}`, '/journal'], [`/blog/${slug}`, '/journal']]),
]
