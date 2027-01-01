import { builderProgram } from '../data/programOverview.js'
import { company } from '../data/company.js'

export function studentBuilderCertificateImageSchema() {
  return {
    '@type': 'ImageObject', '@id': `${builderProgram.url}#certificate-example`,
    contentUrl: `${company.url}${builderProgram.certificateExample}`,
    name: 'HanovaDevs Student Builder Program certificate of completion — 2026 sample',
    caption: 'Sample certificate of completion for the 2026 HanovaDevs Student Builder Program. It is not an issued credential.',
    width: 903, height: 591,
    about: { '@id': `${builderProgram.url}#program` },
  }
}

export function studentBuilderSchema() {
  return {
    '@type': 'EducationalOccupationalProgram', '@id': `${builderProgram.url}#program`,
    name: `HanovaDevs ${builderProgram.name}`, url: builderProgram.url,
    description: builderProgram.description, provider: { '@id': `${company.url}/#organization` },
    image: `${company.url}${builderProgram.logo}`,
    educationalProgramMode: 'online', timeToComplete: 'P8W',
    mainEntityOfPage: { '@id': `${builderProgram.url}#webpage` },
  }
}
