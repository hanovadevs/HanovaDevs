import { courseSpecifications } from './curricula.js'
import { academyPath, academyLabel } from './identity.js'
export { academyPath, academyName } from './identity.js'

export const academyDescription = `${academyLabel} by HanovaDevs offers ${courseSpecifications.length} upcoming professional and corporate training programs in Pakistan.`
export const academyTracks = {
  professional: { title: 'Flagship professional programs', description: 'Core skills you can apply across teams and industries.' },
  industry: { title: 'Industry-specific programs', description: 'Practical simulations based on the way your sector works.' },
}
export const courses = courseSpecifications.map(course => ({
  ...course, path: `${academyPath}/${course.slug}`, image: `/academy/courses/${course.slug}.webp`,
}))
const coursesBySlug = new Map(courses.map(course => [course.slug, course]))
export const getCourse = slug => coursesBySlug.get(slug)
export const academyRoutes = [academyPath, ...courses.map(course => course.path)]

export const enquiryKinds = {
  individual: 'Individual course interest',
  corporate: 'Corporate training',
  partnership: 'Industry partnership',
}

export const academyFaqs = [
  { question: 'What is the Hanova Industry & Workforce Academy?', answer: 'HIWA is a division of HanovaDevs developing practical professional training and workforce development programs for working professionals and companies in Pakistan. Programs focus on applying technology to the work people already do.' },
  { question: 'Can I enroll in a course now?', answer: 'The programs are upcoming. You can register interest, but this does not book a seat or commit you to payment. Cohort dates, locations, delivery arrangements and fees are not yet confirmed.' },
  { question: 'Do I need a technical background?', answer: 'It depends on the course. AI at Work requires basic browser, email and document skills and no coding. Specialist programs may assume familiarity with their field or with spreadsheets. Each syllabus lists the exact entry requirements.' },
  { question: 'What certificate can I earn?', answer: 'The planned Hanova completion certificate requires at least 80% attendance, a score of 70/100 or higher, a submitted capstone and no unresolved critical safety or privacy breach. It is not an externally accredited qualification or a professional license.' },
  { question: 'Can you train a department or company team?', answer: 'Yes, you can enquire about a tailored team program. The proposed format starts with a discovery conversation about one workflow, then pairs guided training with a safe pilot, assigned ownership and a 30-day adoption review. Software implementation is separately scoped.' },
  { question: 'What is the difference between a masterclass and a skills lab?', answer: 'A masterclass demonstrates selected workflows and includes group practice. A skills lab involves individual guided exercises, a capstone and formal assessment. Attending a masterclass does not replace completing the full lab.' },
]

export function filterCourses(query, track, duration) {
  const normalize = text => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const words = normalize(query).split(' ').filter(Boolean)
  return courses.filter(course => {
    if ((track && course.track !== track) || (duration && course.days !== Number(duration))) return false
    const search = normalize([course.title, course.focus, course.concept, course.audience, course.result, course.tools,
      ...course.modules.flatMap(module => [module.title, ...module.topics])].join(' ')).split(' ')
    return words.every(word => search.some(token => token.startsWith(word)))
  })
}
