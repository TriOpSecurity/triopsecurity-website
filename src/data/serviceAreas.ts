/**
 * Services page tabs. Each area pairs a service (what we do) with the
 * matching solution (the problem it addresses), so the two read as one.
 * Ids of services and solutions stay as anchors, so old links such as
 * /services#web-app-vapt or /services#external-asm open the right tab.
 */
import { services, type Service } from '@/data/services'
import { solutions, type Solution } from '@/data/products'

interface AreaDef {
  id: string
  /** Short label shown on the tab. */
  label: string
  /** [serviceId, solutionId] pairs, in display order. */
  pairs: [string, string][]
}

const areaDefs: AreaDef[] = [
  {
    id: 'web-api',
    label: 'Web & API',
    pairs: [
      ['web-app-vapt', 'web-app-security'],
      ['api-security-testing', 'api-security'],
    ],
  },
  {
    id: 'network',
    label: 'Network & infrastructure',
    pairs: [['network-security-assessment', 'infrastructure-security']],
  },
  {
    id: 'attack-surface',
    label: 'Attack surface',
    pairs: [['attack-surface-assessment', 'external-asm']],
  },
  {
    id: 'red-team',
    label: 'Red team',
    pairs: [['red-team-assessments', 'offensive-assessments']],
  },
  {
    id: 'consulting',
    label: 'Consulting & remediation',
    pairs: [['security-consulting', 'vuln-management']],
  },
]

export interface ServiceArea {
  id: string
  label: string
  items: { service: Service; solution?: Solution }[]
}

export const serviceAreas: ServiceArea[] = areaDefs.map((a) => ({
  id: a.id,
  label: a.label,
  items: a.pairs.flatMap(([serviceId, solutionId]) => {
    const service = services.find((s) => s.id === serviceId)
    if (!service) return []
    return [{ service, solution: solutions.find((s) => s.id === solutionId) }]
  }),
}))

/** The area that owns an anchor id (area, service or solution id), if any. */
export function areaForAnchor(id: string): ServiceArea | undefined {
  return serviceAreas.find(
    (a) =>
      a.id === id ||
      a.items.some((it) => it.service.id === id || it.solution?.id === id),
  )
}
