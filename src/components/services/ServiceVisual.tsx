import type { Service } from '../../config/services'
import { ApiMockup } from './mockups/ApiMockup'
import { AutomationMockup } from './mockups/AutomationMockup'
import { CloudMockup } from './mockups/CloudMockup'
import { ConsultingMockup } from './mockups/ConsultingMockup'
import { CustomSoftwareMockup } from './mockups/CustomSoftwareMockup'
import { CybersecurityMockup } from './mockups/CybersecurityMockup'
import { DatabaseMockup } from './mockups/DatabaseMockup'
import { EnterpriseMockup } from './mockups/EnterpriseMockup'
import { SaasMockup } from './mockups/SaasMockup'
import { WebMockup } from './mockups/WebMockup'

const VB_W = 560
const VB_H = 420

function StillVisual({ service }: { service: Service }) {
  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true" focusable="false">
      <rect x={232} y={162} width={96} height={96} rx={22} fill="var(--cine-surface)" stroke="var(--cine-mint)" strokeWidth={2} />
      <foreignObject x={256} y={186} width={48} height={48}>
        <div className="flex h-full w-full items-center justify-center text-mint-600 dark:text-mint-400">
          <service.icon className="h-12 w-12" aria-hidden="true" />
        </div>
      </foreignObject>
    </svg>
  )
}

const MOCKUPS: Record<string, () => React.ReactElement> = {
  'custom-software': CustomSoftwareMockup,
  saas: SaasMockup,
  enterprise: EnterpriseMockup,
  automation: AutomationMockup,
  cybersecurity: CybersecurityMockup,
  cloud: CloudMockup,
  database: DatabaseMockup,
  api: ApiMockup,
  web: WebMockup,
  consulting: ConsultingMockup,
}

export function hasServiceMockup(service: Service): boolean {
  return service.id in MOCKUPS
}

export function ServiceVisual({ service }: { service: Service }) {
  const Mockup = MOCKUPS[service.id]
  return Mockup ? <Mockup /> : <StillVisual service={service} />
}
