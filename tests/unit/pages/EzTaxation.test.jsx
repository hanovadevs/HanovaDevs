import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { describe, expect, it } from 'vitest'
import CaseStudy from '../../../src/pages/projects/CaseStudy'
import { caseStudyById } from '../../../src/data/caseStudies'
import { leadershipTeam } from '../../../src/data/leadership'
import { legacyRedirects, publicRoutes } from '../../../src/data/routes'

describe('EZ Taxation showcase and corrected CTO', () => {
  it('publishes the case study and its real public views', () => {
    const project = caseStudyById.eztaxation
    expect(publicRoutes).toContain(project.path)
    render(<HelmetProvider><MemoryRouter initialEntries={['/projects/eztaxation']}><Routes><Route path="/projects/:id" element={<CaseStudy />} /></Routes></MemoryRouter></HelmetProvider>)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('EZ Tax & Accounting Center')
    fireEvent.click(screen.getByRole('tab', { name: /Service discovery/ }))
    expect(screen.getByRole('tabpanel').querySelector('img')).toHaveAttribute('src', '/case-studies/eztaxation-services.webp')
  })
  it('uses Faizan Ahmad and redirects the retired name', () => {
    const cto = leadershipTeam.find(member => member.role === 'CTO')
    expect(cto.name).toBe('Faizan Ahmad')
    expect(cto.profile).toBe('/team/faizan-ahmad')
    expect(legacyRedirects).toContainEqual(['/team/faizan-javed', cto.profile])
  })
})
