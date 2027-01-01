import assert from 'node:assert/strict'
import { readFile, access, readdir } from 'node:fs/promises'
import { JSDOM } from 'jsdom'
import { publicRoutes, legacyRedirects, routeModifiedAt } from '../../src/data/routes.js'
import { company } from '../../src/data/company.js'
import { leadershipProfiles, leadershipFaqs } from '../../src/data/leadershipProfiles.js'
import { builderProgram, studentBuilders, programFaqs } from '../../src/data/studentBuilderProgram.js'
import { stepsy, stepsyScenes, stepsyFaqs } from '../../src/data/stepsy.js'
import { services } from '../../src/data/services.js'
import { caseStudies } from '../../src/data/caseStudies.js'
import { projectWorkflows } from '../../src/data/projectWorkflows.js'
import { mojym } from '../../src/data/mojym.js'
import { deskCapsule, deskCapsuleFaq } from '../../src/data/deskcapsule.js'
import { homeAnswers } from '../../src/data/homeAnswers.js'
import { newsArticles, newsUpdatedAt } from '../../src/data/news.js'
import { clientStories, clientStoriesUpdatedAt } from '../../src/data/clientStories.js'
import { academyFaqs, academyName, academyPath, courses } from '../../src/data/academy/index.js'
import { academyHeroImage, academyLabel, academyShortName } from '../../src/data/academy/identity.js'
import { deliveryStandard } from '../../src/data/academy/curricula.js'
import { engineeringAreas } from '../../src/data/engineeringAreas.js'

const config = JSON.parse(await readFile('vercel.json', 'utf8'))
const checkedAssets = new Set()
async function checkAsset(url) {
  const cleanPath = decodeURIComponent(url.split('?')[0])
  if (checkedAssets.has(cleanPath)) return
  let directory = 'dist'
  for (const segment of cleanPath.split('/').filter(Boolean)) {
    assert((await readdir(directory)).includes(segment), `${url}: missing asset or case mismatch at ${directory}/${segment}`)
    directory += `/${segment}`
  }
  await access(directory)
  checkedAssets.add(cleanPath)
}
const seenTitles = new Set()
for (const route of publicRoutes) {
  const html = await readFile(route === '/' ? 'dist/index.html' : `dist${route}/index.html`, 'utf8')
  const dom = new JSDOM(html), document = dom.window.document
  assert.equal(document.querySelectorAll('h1').length, 1, `${route}: one main heading`)
  assert.equal(document.querySelectorAll('title').length, 1, `${route}: one title`)
  assert.equal(document.querySelectorAll('meta[name="description"]').length, 1, `${route}: one description`)
  assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 1, `${route}: one canonical`)
  assert.equal(document.querySelector('link[rel="canonical"]').href, `${company.url}${route}`, `${route}: correct canonical`)
  assert.equal(new URL(document.querySelector('meta[property="og:url"]').content).origin, company.url, `${route}: consistent preferred host`)
  assert(!seenTitles.has(document.title), `${route}: unique title`); seenTitles.add(document.title)
  const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].map(node => JSON.parse(node.textContent))
  assert.equal(schemas.length, 1, `${route}: one JSON-LD graph`)
  assert.equal(schemas[0]['@graph'].find(node => node['@type'] === 'Organization').foundingDate, '2022')
  const organization = schemas[0]['@graph'].find(node => node['@type'] === 'Organization')
  const hira = schemas[0]['@graph'].find(node => node['@type'] === 'Person' && node.name === 'Hira Maqsood')
  assert(hira, `${route}: co-founder entity`)
  assert.equal(hira.jobTitle, 'Co-founder & Chief Operating Officer')
  assert(organization.founder.some(founder => founder['@id'] === hira['@id']), `${route}: co-founder relationship`)
  const member = leadershipProfiles.find(person => person.profile === route)
  if (member) {
    const profile = schemas[0]['@graph'].find(node => node['@type'] === 'ProfilePage')
    assert.equal(profile.mainEntity['@id'], member.entityId)
    assert.equal(document.querySelector('h1').textContent, member.name)
    assert(document.querySelector('main').textContent.includes(member.description), 'Profile schema matches visible bio')
    assert.equal(document.querySelector('meta[property="og:image"]').content, `${company.url}${member.image}`)
    assert.equal(schemas[0]['@graph'].find(node => node['@type'] === 'FAQPage').mainEntity.length, leadershipFaqs(member).length)
    for (const faq of leadershipFaqs(member)) assert(document.querySelector('main').textContent.includes(faq.answer), `${route}: visible FAQ answer`)
    assert.equal(schemas[0]['@graph'].filter(node => node['@id'] === member.entityId).length, 1)
    if (member.externalProfile) {
      assert([...document.querySelectorAll('main .leader-profile__external')].some(link => link.getAttribute('href') === member.externalProfile))
      assert(schemas[0]['@graph'].find(node => node['@id'] === member.entityId)?.sameAs.includes(member.externalProfile))
    }
    if (member.illustration) assert(!schemas[0]['@graph'].find(node => node['@id'] === member.entityId).image, 'Do not present fictional avatar as an actual likeness in Person schema')
  }
  assert(!JSON.stringify(schemas).match(/aggregateRating|ratingValue|streetAddress|"award"/), `${route}: evidence-safe schema`)
  if (route === '/') {
    const products = [...document.querySelectorAll('#products-teaser article')]
    assert.equal(products.length, 4, 'The homepage showcases all four in-house products')
    for (const [index, id] of ['mojym', 'stepsy', 'omnai', 'eunoia'].entries()) {
      assert(products[index].querySelector(`a[href="/products/${id}"]`), `Homepage links directly to ${id}`)
      const image = products[index].querySelector('img')
      assert(image.alt && image.getAttribute('loading') === 'lazy', `${id}: described, lazy-loaded product preview`)
      await checkAsset(image.getAttribute('src'))
    }
    assert(document.querySelector(`#products-teaser a[href="${company.products.eunoia.storeUrl}"]`))
    assert.deepEqual([...document.querySelectorAll('#home-technology li h3')].map(node => node.textContent), engineeringAreas.map(area => area.name))
    assert(document.querySelector('#home-technology a[href="/stack"]'))
    assert(document.querySelector(`main a[href="${academyPath}"]`), 'Homepage links to the training academy')
    assert(document.querySelector('#home-hiwa-title').textContent.includes(academyLabel))
    const academySpotlight = document.querySelector('#workforce-academy')
    assert(academySpotlight.querySelector(`a[href="${academyPath}#corporate"]`), 'Homepage links to HIWA corporate training')
    assert.equal(academySpotlight.querySelector('img').getAttribute('src'), academyHeroImage)
    assert(!document.querySelector('main .program-spotlight'), 'Student Builder strip is not displayed on the homepage')
    assert(document.querySelector('#services-teaser').compareDocumentPosition(academySpotlight) & document.defaultView.Node.DOCUMENT_POSITION_FOLLOWING, 'HIWA is a full section after services')
    assert.equal(organization.department.alternateName, academyShortName)
    assert.equal(organization.department['@id'], `${company.url}${academyPath}#academy`)
    assert.equal(document.querySelector('.hero__glass-img').getAttribute('src'), '/hero-ecosystem-1672.webp')
    assert.equal(document.querySelector('.hero__glass-img').getAttribute('fetchpriority'), 'high')
    assert.equal(document.querySelectorAll('.hero__headline-line').length, 2)
    assert.equal(document.querySelectorAll('.home-answers details').length, homeAnswers.length)
    for (const answer of homeAnswers) assert(document.querySelector('.home-answers').textContent.includes(answer.answer), 'Visible answers match structured answers')
    for (const study of caseStudies) assert(document.querySelector(`#featured-projects a[href="${study.path}"]`), 'Homepage links directly to each case study')
    assert.equal(schemas[0]['@graph'].find(node => node['@type'] === 'FAQPage').mainEntity.length, homeAnswers.length)
  }
  if (route === academyPath) {
    const graph = schemas[0]['@graph']
    const list = graph.find(node => node['@type'] === 'ItemList')
    assert.equal(list.numberOfItems, courses.length)
    assert.deepEqual(list.itemListElement.map(item => item.url), courses.map(course => `${company.url}${course.path}`))
    assert.equal(graph.find(node => node.name === academyName).parentOrganization['@id'], `${company.url}/#organization`)
    assert(document.title.includes(academyLabel), 'Academy title pairs the full name and acronym')
    const hero = document.querySelector('.hiwa-workshop img')
    assert.equal(hero.getAttribute('src'), academyHeroImage)
    assert.equal(hero.getAttribute('fetchpriority'), 'high')
    for (const variant of hero.getAttribute('srcset').split(',')) await checkAsset(variant.trim().split(' ')[0])
    assert(document.querySelector('head link[rel="stylesheet"][href*="Academy"]'), 'Academy CSS is linked for no-JavaScript views')
    for (const course of courses) {
      const link = document.querySelector(`main #programs a[href="${course.path}"]`)
      assert(link, `${course.path}: linked without JavaScript`)
      const card = link.closest('article')
      assert(card.classList.contains(`hiwa-card--${course.track}`), `${course.path}: correct card track`)
      assert.equal(card.querySelectorAll('a').length, 1, `${course.path}: one curriculum link per card`)
      assert.equal(card.querySelector('.hiwa-card__outcome dd').textContent, course.result)
      assert.equal(card.querySelector('.hiwa-card__audience dd').textContent, course.audience)
      assert.equal(card.querySelector('.hiwa-card__duration').textContent, `${course.days} days · ${course.hours} hours`)
      const courseArt = card.querySelector('.hiwa-card__art')
      assert.equal(courseArt.getAttribute('src'), `/academy/courses/${course.slug}.webp`)
      assert.equal(courseArt.getAttribute('loading'), 'lazy')
      assert.equal(courseArt.getAttribute('alt'), '', 'Decorative art does not repeat the course heading')
      await checkAsset(courseArt.getAttribute('src'))
    }
    for (const faq of academyFaqs) assert(document.querySelector('#academy-faq').textContent.includes(faq.answer))
  }
  const course = courses.find(item => item.path === route)
  if (course) {
    const graph = schemas[0]['@graph']
    const courseNode = graph.find(node => node['@type'] === 'Course')
    assert.equal(courseNode.name, course.title)
    assert.equal(courseNode.description, course.result)
    assert.equal(courseNode.timeRequired, `PT${course.hours}H`)
    assert(!courseNode.offers && !courseNode.hasCourseInstance, 'Upcoming programs must not imply scheduled or bookable cohorts')
    const heroImage = document.querySelector('.hiwa-course-hero__visual img')
    assert.equal(heroImage.getAttribute('src'), course.image, `${route}: course hero reuses the matching card image`)
    assert.equal(heroImage.getAttribute('fetchpriority'), 'high')
    assert.equal(heroImage.getAttribute('alt'), '', 'The course title remains the accessible label')
    await checkAsset(course.image)
    const modules = [...document.querySelectorAll('.hiwa-modules details')]
    assert.equal(modules.length, 6)
    for (const [index, module] of course.modules.entries()) {
      for (const value of [module.title, module.duration, module.lab, ...module.topics, deliveryStandard.evidence]) assert(modules[index].textContent.includes(value), `${route}: missing module ${index + 1} content`)
    }
    const body = document.querySelector('main').textContent
    for (const value of [course.duration, course.audience, course.prerequisites, ...course.outcomes, course.tools, course.trainer, course.workplaceCase, course.deliverables, course.measures, deliveryStandard.completion, deliveryStandard.adoption]) assert(body.includes(value), `${route}: missing curriculum requirement`)
    assert.equal(document.querySelectorAll('.hiwa-rubric tbody tr').length, 5)
    for (const partner of course.related) assert(document.querySelector(`#related-programs a[href="${academyPath}/${partner}"]`))
    assert.equal(document.querySelector('form.hiwa-form').getAttribute('method'), 'post')
  }
  if (route === '/news') {
    const list = schemas[0]['@graph'].find(node => node['@type'] === 'ItemList')
    assert.equal(list.numberOfItems, newsArticles.length)
    assert.equal(document.querySelectorAll('.nw2-lead, .nw2-card').length, newsArticles.length)
    assert.equal(document.querySelector('.nw2-lead time').getAttribute('datetime'), newsArticles[0].publishedAt)
    assert.equal(routeModifiedAt(route), newsUpdatedAt)
    for (const article of newsArticles) assert(document.querySelector(`main a[href="${article.sourceUrl}"]`), 'Each briefing item links to its source without JavaScript')
    assert(!schemas[0]['@graph'].some(node => node['@type'] === 'NewsArticle'), 'Curated sources are not original HanovaDevs reporting')
  }
  if (route === '/projects' || route === '/services') {
    const items = route === '/projects' ? caseStudies : services
    const list = schemas[0]['@graph'].find(node => node['@type'] === 'ItemList')
    assert.equal(list.numberOfItems, items.length)
    for (const item of list.itemListElement) assert(document.querySelector(`main a[href="${new URL(item.url).pathname}"]`), 'Collection schema links to visible destinations')
    if (route === '/projects') assert.equal(document.querySelectorAll('.work-card--featured').length, caseStudies.length)
  }
  const service = services.find(item => route === `/services/${item.id}`)
  if (route === '/reviews') {
    assert.equal(document.querySelectorAll('.review-story').length, clientStories.length)
    assert.equal(schemas[0]['@graph'].find(node => node['@type'] === 'ItemList').numberOfItems, caseStudies.length)
    assert(document.querySelector('#story-growtech').textContent.includes('Affan Mughal'))
    assert(document.querySelector('#story-growtech').textContent.includes('Founder'))
    assert.equal(routeModifiedAt(route), clientStoriesUpdatedAt)
    assert(!document.querySelector('.review-story:not(#story-growtech) blockquote'), 'No invented attributed quotes')
    const suppliedReview = clientStories.find(story => story.id === 'growtech').review
    assert(document.querySelector('#story-growtech blockquote').textContent.includes(suppliedReview.excerpt), 'Supplied client review excerpt')
    for (const paragraph of suppliedReview.paragraphs) assert(document.querySelector('#story-growtech .review-story__review details').textContent.includes(paragraph), 'Full supplied review remains crawlable')
    assert(!/aggregateRating|reviewRating|ratingValue/.test(JSON.stringify(schemas)), 'No unsupported rating schema')
    for (const study of caseStudies) assert(document.querySelector(`main a[href="${study.path}"]`), 'Reviews link to every case study')
  }
  if (service) {
    const entity = schemas[0]['@graph'].find(node => node['@type'] === 'Service')
    assert.equal(entity.name, service.title)
    assert(!entity.offers && !entity.aggregateRating, `${route}: no unsupported price or rating`)
    assert.equal(document.querySelectorAll('.work-faq-list details').length, service.faqs.length)
    for (const faq of service.faqs) assert(document.querySelector('main').textContent.includes(faq.answer), `${route}: visible FAQ answer`)
    assert.equal(document.querySelectorAll('.service-capabilities article').length, 4)
    assert.equal(document.querySelectorAll('.service-project-type').length, 6)
    assert.equal(document.querySelectorAll('.service-problem').length, 10)
    assert.equal(document.querySelectorAll('.service-engagement-grid article').length, 3)
    assert.equal(document.querySelectorAll('.service-preparation-list li').length, 4)
    assert.equal(document.querySelectorAll('.service-measurement-grid li').length, 3)
    assert.equal(document.querySelector('.service-visual img').getAttribute('src'), service.experience.image)
    for (const [problem, solution, validation] of service.experience.problems) {
      assert(document.querySelector('#service-problems').textContent.includes(problem), `${route}: crawlable problem`)
      assert(document.querySelector('#service-problems').textContent.includes(solution), `${route}: crawlable solution`)
      assert(document.querySelector('#service-problems').textContent.includes(validation), `${route}: crawlable validation`)
    }
    assert(document.querySelector('main a[href*="source=service"]'), `${route}: contextual enquiry path`)
  }
  const study = caseStudies.find(item => item.path === route)
  if (study) {
    const entity = schemas[0]['@graph'].find(node => node['@type'] === 'CreativeWork')
    assert.equal(entity.name, `${study.title} ${study.featured ? 'project' : 'website'} case study`)
    assert.equal(document.querySelector('.case-desktop-capture img').getAttribute('src'), study.image)
    if (study.mobileImage) assert.equal(document.querySelector('.case-mobile-capture img').getAttribute('src'), study.mobileImage)
    else assert(!document.querySelector('.case-mobile-capture'), 'No invented mobile screenshot')
    assert(document.querySelector('#case-evidence').textContent.includes('No verified before-and-after revenue'), `${route}: honest measurement status`)
    assert.equal(document.querySelector('time').getAttribute('datetime'), study.reviewedAt)
    assert(document.querySelector('main a[href*="source=case-study"]'), `${route}: case enquiry context`)
    if (study.showcase) {
      assert.equal(document.querySelectorAll('.case-showcase__panel').length, study.showcase.length)
      for (const view of study.showcase) assert(document.querySelector(`main img[src="${view.image}"]`), `${route}: supplied showcase capture`)
      assert.equal(schemas[0]['@graph'].find(node => node['@type'] === 'FAQPage').mainEntity.length, study.faqs.length)
      for (const faq of study.faqs) assert(document.querySelector('#case-questions').textContent.includes(faq.answer), `${route}: visible FAQ answer`)
    }
  }
  const workflow = projectWorkflows.find(item => item.path === route)
  if (workflow) {
    assert.equal(document.querySelector('h1').textContent, workflow.title)
    assert.equal(document.querySelector('.workflow-hero-figure img').getAttribute('src'), workflow.image)
    assert.equal(document.querySelectorAll('.work-faq-list details').length, workflow.faqs.length)
    assert(document.querySelector('.workflow-switcher a[aria-current="page"]'))
    assert(!document.querySelector('iframe'), 'Private applications must not be embedded')
  }
  if (route === builderProgram.path) {
    const program = schemas[0]['@graph'].find(node => node['@type'] === 'EducationalOccupationalProgram')
    assert.equal(program.timeToComplete, 'P8W')
    assert.equal(program.educationalProgramMode, 'online')
    assert(!program.startDate && !program.endDate && !program.offers, 'No invented program dates or fees')
    const cards = [...document.querySelectorAll('.sbp-builder')]
    assert.equal(cards.length, 13)
    assert.deepEqual(cards.map(card => card.dataset.builderId), Array.from({ length: 13 }, (_, index) => `HD-SB-${String(index + 1).padStart(3, '0')}`))
    for (const builder of studentBuilders) {
      const card = document.querySelector(`[data-builder-id="${builder.id}"]`)
      assert(card.querySelector('h3').textContent === builder.name, `${builder.id}: participant identity`)
      assert(card.querySelector('.sbp-builder__id').textContent.includes(builder.id), `${builder.id}: visible ID`)
      if (builder.linkedin) assert(card.querySelector(`a[href="${builder.linkedin}"]`), `${builder.name}: LinkedIn destination`)
      else if (builder.github) assert(card.querySelector(`a[href="${builder.github}"]`), `${builder.name}: GitHub destination`)
      else assert(!card.querySelector('a'), `${builder.name}: do not invent a profile link`)
    }
    assert.equal(document.querySelectorAll('.sbp-mentor').length, 4)
    assert.equal(document.querySelectorAll('.sbp-faq details').length, programFaqs.length)
    assert(!document.querySelector('.sbp-page').textContent.includes('@'), 'No public participant emails')
    assert.equal(program.image, `${company.url}${builderProgram.logo}`)
    const certificateImage = schemas[0]['@graph'].find(node => node['@id'] === `${builderProgram.url}#certificate-example`)
    assert.equal(certificateImage.contentUrl, `${company.url}${builderProgram.certificateExample}`)
    assert.equal(document.querySelector('#certificates img').getAttribute('src'), builderProgram.certificateExample)
    assert(document.querySelector('#certificates').textContent.includes(builderProgram.completion))
    assert(document.querySelector(`#certificates a[href="${builderProgram.verificationUrl}"]`))
    await access('dist/program/student-builder-social-2026-complete.png')
    assert(document.querySelector('.sbp-certificate figcaption').textContent.includes('not an issued credential'))
  }
  if (route === stepsy.path) {
    assert.equal(document.querySelectorAll('.stepsy-scene').length, stepsyScenes.length)
    assert.equal(document.querySelectorAll('.stepsy-faq details').length, stepsyFaqs.length)
    for (const scene of stepsyScenes) assert(document.querySelector(`#stepsy-${scene.id} img`).getAttribute('src').includes(scene.image), `${scene.id}: source image in static HTML`)
    assert(!document.querySelector('[data-cinematic]'), 'No animation-dependent content in prerendered HTML')
    assert(!document.querySelector('a[href*="apps.apple.com"], a[href*="play.google.com"]'), 'No invented store listing')
    assert(document.querySelector('.stepsy-page').textContent.includes('not live deals or signed merchant partnerships'))
    const product = schemas[0]['@graph'].find(node => node['@type'] === 'CreativeWork' && node.name === 'Stepsy')
    assert(product && !product.offers && !product.aggregateRating && !product.operatingSystem, 'Factual preview schema')
    await checkAsset('/media/stepsy/social.png')
  }
  assert(!document.querySelector('script[src*="googletagmanager"], script[src*="_vercel/insights"], iframe[src*="googletagmanager"]'), `${route}: no optional trackers in HTML`)
  assert(!html.includes('\uFFFD'), `${route}: no replacement characters`)
  for (const image of document.querySelectorAll('img[src^="/"]')) {
    await checkAsset(image.getAttribute('src'))
    for (const source of (image.getAttribute('srcset') || '').split(',').filter(Boolean)) {
      const url = source.trim().split(/\s+/)[0]
      if (url.startsWith('/')) await checkAsset(url)
    }
  }
  for (const link of document.querySelectorAll('link[rel="stylesheet"][href^="/"]')) await access(`dist${link.getAttribute('href')}`)
  assert(config.routes.some(rule => rule.src && new RegExp(rule.src).test(route) && rule.dest?.endsWith('index.html')), `${route}: deployment route`)
  dom.window.close()
}
const sitemap = new JSDOM(await readFile('dist/sitemap.xml', 'utf8'), { contentType: 'text/xml' })
assert.deepEqual([...sitemap.window.document.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'loc')].map(node => node.textContent), publicRoutes.map(route => `${company.url}${route}`))
const imageEntries = [...sitemap.window.document.getElementsByTagNameNS('http://www.google.com/schemas/sitemap-image/1.1', 'loc')]
for (const route of ['/products/mojym', '/products/mojym/how-to-use', '/team/noor-fatima']) {
  assert(publicRoutes.includes(route), `${route}: required discovery route`)
  const html = await readFile(`dist${route}/index.html`, 'utf8')
  const page = new JSDOM(html)
  assert.equal(page.window.document.querySelector('link[rel="canonical"]').href, `${company.url}${route}`)
  assert(!page.window.document.querySelector('meta[name="robots"]').content.includes('noindex'))
  const graph = JSON.parse(page.window.document.querySelector('script[type="application/ld+json"]').textContent)['@graph']
  const noor = graph.find(node => node['@type'] === 'Person' && node.name === 'Noor Fatima')
  assert(noor.jobTitle.includes('Co-founder'), `${route}: consistent Noor title`)
  assert(graph.find(node => node['@type'] === 'Organization').founder.some(founder => founder['@id'] === noor['@id']))
  if (route === '/products/mojym') {
    assert(graph.some(node => node['@type'] === 'SoftwareApplication' && node.name === 'Mojym'))
    assert(page.window.document.querySelector('main').textContent.includes('Mojym'))
  }
  page.window.close()
}
const deskCapsulePage = new JSDOM(await readFile(`dist${deskCapsule.path}/index.html`, 'utf8'))
const deskCapsuleDoc = deskCapsulePage.window.document
const deskCapsuleGraph = JSON.parse(deskCapsuleDoc.querySelector('script[type="application/ld+json"]').textContent)['@graph']
const app = deskCapsuleGraph.find(node => node['@type'] === 'SoftwareApplication' && node.name === deskCapsule.name)
assert.equal(app.operatingSystem, deskCapsule.os)
assert.equal(app.installUrl, deskCapsule.downloadUrl)
assert.equal(deskCapsuleGraph.find(node => node['@type'] === 'WebPage').mainEntity['@id'], app['@id'])
assert.equal(deskCapsuleDoc.querySelector('#download a').href, deskCapsule.downloadUrl)
assert.match(deskCapsuleDoc.querySelector('#download').textContent, /unsigned/)
assert.deepEqual([...deskCapsuleDoc.querySelectorAll('.dc-faq details')].map(detail => ({
  question: detail.querySelector('summary').textContent, answer: detail.querySelector('p').textContent,
})), deskCapsuleFaq)
const deskCapsuleScreens = Object.values(deskCapsule.screenshots).map(shot => `${company.url}${shot.src}`)
assert.deepEqual(app.screenshot, deskCapsuleScreens)
assert.deepEqual(imageEntries.filter(entry => entry.parentElement.parentElement.firstElementChild.textContent === `${company.url}${deskCapsule.path}`).map(entry => entry.textContent), deskCapsuleScreens)
deskCapsulePage.window.close()
const productsPage = new JSDOM(await readFile('dist/products/index.html', 'utf8'))
assert(productsPage.window.document.querySelector(`#deskcapsule a[href="${deskCapsule.path}"]`), 'DeskCapsule is linked from the product catalog without JavaScript')
productsPage.window.close()
assert.equal(imageEntries.length, caseStudies.length + projectWorkflows.length + caseStudies.reduce((total, study) => total + (study.showcase?.length || 0), 0) + mojym.screenshots.length + deskCapsuleScreens.length + 2)
assert(imageEntries.some(entry => entry.textContent === `${company.url}${builderProgram.certificateExample}` && entry.parentElement.parentElement.firstElementChild.textContent === builderProgram.url))
assert(imageEntries.some(entry => entry.textContent === `${company.url}${academyHeroImage}` && entry.parentElement.parentElement.firstElementChild.textContent === `${company.url}${academyPath}`))
for (const entry of imageEntries) {
  assert.equal(new URL(entry.textContent).origin, company.url)
  await checkAsset(new URL(entry.textContent).pathname)
}
assert((await readFile('dist/robots.txt', 'utf8')).includes(`Sitemap: ${company.url}/sitemap.xml`))
sitemap.window.close()
const missing = new JSDOM(await readFile('dist/404.html', 'utf8'))
assert(missing.window.document.querySelector('meta[name="robots"]').content.includes('noindex'))
assert(missing.window.document.querySelector('h1').textContent.includes('doesn’t exist'))
missing.window.close()
assert.equal(config.routes.at(-1).status, 404)
for (const [from, to] of legacyRedirects) assert(config.routes.some(rule => rule.src && new RegExp(rule.src).test(from) && rule.headers?.Location === to && rule.status === 308))
const guide = new JSDOM(await readFile('dist/journal/hanovadevs-software-company-guide/index.html', 'utf8'))
assert(guide.window.document.querySelectorAll('.article-content h2').length >= 18)
assert(guide.window.document.querySelector('.article-content').textContent.length > 18000)
guide.window.close()
console.log(`PASS: ${publicRoutes.length} JavaScript-free pages, unique metadata, factual schema, local assets, sitemap, consent defaults, redirects and 404 configuration.`)
