const image = view => `/case-studies/eztaxation-${view}.webp`

// Delivery attribution supplied by HanovaDevs; public interface reviewed 6 December 2026.
export const eztaxationProject = {
  id: 'eztaxation', title: 'EZ Tax & Accounting Center', client: 'EZ Tax & Accounting Center',
  category: 'Tax & accounting website', group: 'Websites', tone: 'blue', edition: '06',
  url: 'https://eztaxation.com/', workType: 'Professional services website & tax-intake entry points',
  reviewedAt: '2026-12-06', modifiedAt: '2026-12-06', evidenceLabel: 'Public website capture',
  imageWidth: 1600, imageHeight: 1000, cardWidth: 800,
  headline: 'Important paperwork. A clearer place to begin.',
  summary: 'A professional-services website connecting tax preparation, accounting, document preparation and notary information with a guided tax-intake journey and client sign-in.',
  challenge: 'Explain several professional services while giving new and returning tax clients a clear next step.',
  problem: 'Visitors need to distinguish individual and business tax services from document preparation and notary enquiries. The website also needs to explain how intake works, where returning clients sign in and why submitting intake information is different from filing a tax return.',
  approach: [
    ['Organize around visitor needs', 'Separate individual, business and document-support offerings help visitors identify the appropriate service.'],
    ['Explain the intake journey', 'A five-step public guide introduces account creation, information entry, supporting documents, review and the provider’s fee-payment instructions.'],
    ['Keep the next step clear', 'Client sign-in and intake actions sit alongside direct-contact destinations for questions and non-tax services.'],
  ],
  delivered: ['A coordinated tax and accounting website', 'Individual and business service sections', 'Document preparation and notary service information', 'A five-step tax-intake explanation', 'Client and staff sign-in entry points', 'Contact routes and frequently asked questions'],
  observations: [
    ['Service-led information', 'The public homepage groups services for individuals, businesses and document preparation/notary needs.'],
    ['Clear submission boundary', 'The public guide states that submitting intake sends information to the team and does not itself file a tax return.'],
    ['Returning-client access', 'The homepage provides client sign-in and a route back to the client portal. Private account functionality was not tested.'],
  ],
  outcome: 'A public destination connecting service discovery, intake guidance and account entry points in one consistent experience.',
  solution: 'A restrained professional-services layout with readable service groups, a step-by-step explanation and clear client actions.',
  services: ['web-design', 'software-development'], tags: ['Professional services', 'Tax intake', 'Client journeys'],
  image: image('desktop'), cardImage: image('card'), detailImage: image('services'),
  imageAlt: 'EZ Tax and Accounting Center homepage with tax-service introduction and client-intake preview',
  captureCaption: 'Public website capture · 6 December 2026.',
  reviewNote: 'Delivery attribution supplied by HanovaDevs. Only public website content was reviewed. No account was created, tax information uploaded, payment made or return filed. Private portal behavior, encryption, tax compliance and business results were not independently audited.',
  showcaseHeading: { eyebrow: 'Inside EZ Tax / The client journey', title: 'Clarity before', accent: 'the paperwork.', description: 'Explore the public introduction, service groups and intake guidance.', label: 'EZ Taxation public website views', caption: 'Public website captures · 6 December 2026 · No private client information shown.' },
  showcase: [
    { id: 'introduction', label: 'First impression', title: 'A calm place to start.', image: image('desktop'), width: 1600, height: 1000, alt: 'EZ Taxation homepage introduction and portal preview', text: 'The opening introduces the service offering and gives new and returning clients separate next steps.' },
    { id: 'services', label: 'Service discovery', title: 'Find the right kind of help.', image: image('services'), width: 1600, height: 1000, alt: 'EZ Taxation individual, business and document-support service groups', text: 'Distinct service groups clarify the range of assistance without presenting document or notary enquiries as online tax intake.' },
    { id: 'journey', label: 'Intake guidance', title: 'Know what happens next.', image: image('journey'), width: 1600, height: 1000, alt: 'EZ Taxation step-by-step public tax intake guide', text: 'The public guide explains the journey from account creation to team review, distinguishing intake submission from tax filing.' },
  ],
  faqs: [
    { question: 'What is the EZ Taxation project?', answer: 'A website delivered by HanovaDevs for EZ Tax & Accounting Center, presenting professional services, tax-intake guidance and client/staff sign-in entry points.' },
    { question: 'Does submitting the online intake file a tax return?', answer: 'The public website explicitly states that submitting intake sends information to its team; it does not file the tax return.' },
    { question: 'Does this case study show private tax documents?', answer: 'No. The screenshots show public website sections only. No account, private record, payment or tax submission was accessed or tested.' },
    { question: 'Are measured business results available?', answer: 'No independently verified growth figures or customer testimonial have been supplied for this case study. It documents the delivered public interface.' },
  ],
}
