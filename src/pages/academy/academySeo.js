import { academyName, academyPath, courses } from '../../data/academy/index.js'
import { company } from '../../data/company.js'
import { canonicalUrl, collectionGraph } from '../../lib/seo.js'

export const academyImage = '/academy/hiwa-social.jpg'
export const academyCrumbs = [{ name: 'Home', item: '/' }, { name: 'Training & Development', item: academyPath }]
export const academyEntity = { '@id': `${canonicalUrl(academyPath)}#academy` }
export const academyOrg = {
  '@type': 'Organization', ...academyEntity, name: academyName, alternateName: 'HIWA',
  url: canonicalUrl(academyPath), email: company.email, areaServed: { '@type': 'Country', name: 'Pakistan' },
  parentOrganization: { '@id': `${company.url}/#organization` },
}
export const academyCollection = collectionGraph(academyPath, 'HIWA training programs',
  courses.map(course => ({ name: course.title, path: course.path })))

export function courseSchema(course) {
  return {
    '@type': 'Course', '@id': `${canonicalUrl(course.path)}#course`,
    url: canonicalUrl(course.path), name: course.title, description: course.result,
    provider: { ...academyEntity, name: academyName }, courseCode: course.id,
    inLanguage: 'en', timeRequired: `PT${course.hours}H`, educationalLevel: course.level,
    coursePrerequisites: course.prerequisites, teaches: course.outcomes,
  }
}
