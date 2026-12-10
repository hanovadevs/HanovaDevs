import { company } from './company.js'

// Leadership identities supplied by the company owner; detailed profile copy loads with the profile route.
export const leadershipTeam = [
  {
    id: 'ali-haider', name: 'Ali Haider', role: 'Founder & CEO', jobTitle: 'Founder & CEO', email: 'ali@hanovadevs.com',
    focus: 'Company direction & strategy', image: company.founder.image, smallImage: '/people/ali-haider-480.webp',
    alt: 'Ali Haider, founder of HanovaDevs', tone: 'teal', profile: '/team/ali-haider',
    entityId: `${company.founder.url}/#person`, externalProfile: company.founder.url,
    description: 'Ali Haider is the founder and CEO of HanovaDevs, which he founded in 2022. His role focuses on company direction, business strategy and connecting ideas with useful software.',
    knowsAbout: ['Company strategy', 'Product planning', 'Software business', 'Digital products'],
  },
  {
    id: 'hira-maqsood', name: company.coFounder.name, role: company.coFounder.role, jobTitle: company.coFounder.jobTitle, email: 'hira@hanovadevs.com',
    focus: 'Original ideas, strategic planning & operations', image: company.coFounder.image, smallImage: '/people/hira-maqsood-480.webp',
    alt: 'Hira Maqsood, co-founder and COO of HanovaDevs', tone: 'rose', profile: company.coFounder.path,
    entityId: `${company.coFounder.url}#person`, description: company.coFounder.description, knowsAbout: company.coFounder.knowsAbout,
  },
  {
    id: 'noor-fatima', name: 'Noor Fatima', role: 'Co-founder, CMO & Business Analyst', jobTitle: 'Co-founder, Chief Marketing Officer & Business Analyst', focus: 'Brand, growth & business analysis',
    image: '/people/noor-fatima.webp', smallImage: '/people/noor-fatima-480.webp',
    alt: 'Noor Fatima, co-founder, CMO and Business Analyst at HanovaDevs', tone: 'sage', profile: '/team/noor-fatima',
    entityId: `${company.url}/team/noor-fatima#person`, email: 'noor@hanovadevs.com',
    externalProfile: 'https://noor.hanovadevs.com/', externalProfileLabel: 'View Noor’s portfolio',
    description: 'Noor Fatima is a co-founder, Chief Marketing Officer and Business Analyst at HanovaDevs. Her role connects brand direction, marketing communication and business analysis with clear audience messaging and an understanding of business needs.',
    knowsAbout: ['Brand direction', 'Marketing communication', 'Audience messaging', 'Business analysis', 'Business requirements'],
  },
  {
    id: 'faizan-ahmad', name: 'Faizan Ahmad', role: 'CTO', jobTitle: 'Chief Technology Officer', focus: 'Technology & engineering',
    image: '/people/faizan-ahmad.webp', smallImage: '/people/faizan-ahmad-480.webp',
    imageHeight: 1067, portraitPosition: 'center 35%',
    alt: 'Faizan Ahmad, CTO of HanovaDevs', tone: 'blue', profile: '/team/faizan-ahmad',
    entityId: `${company.url}/team/faizan-ahmad#person`,
    description: 'Faizan Ahmad is the Chief Technology Officer of HanovaDevs. His role focuses on technical direction, engineering decisions and connecting software implementation with project requirements.',
    knowsAbout: ['Technical direction', 'Software engineering', 'Implementation planning'],
  },
]
