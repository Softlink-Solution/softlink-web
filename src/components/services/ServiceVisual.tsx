import type { Service } from '../../config/services'
import { CybersecurityMockup } from './mockups/CybersecurityMockup'
import { CustomSoftwareMockup } from './mockups/CustomSoftwareMockup'

const VB_W = 560
const VB_H = 420

function Visual({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

function TenantsVisual() {
  // one platform bar, five tenants connect upward
  const tenants = [90, 180, 280, 380, 470]
  return (
    <Visual>
      <g className="svc-tenant">
        <rect className="platform svc-anim" x={170} y={300} width={220} height={56} rx={14} />
        {tenants.map((x, i) => {
          const delay = `${i * 0.35}s`
          const y = 70 + (i % 2) * 24
          return (
            <g key={x}>
              <line
                className="svc-anim"
                style={{ animationDelay: delay }}
                x1={x + 24}
                y1={300}
                x2={280}
                y2={336}
                stroke="var(--cine-mint)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray={320}
              />
              <rect
                className="svc-anim"
                style={{ animationDelay: delay }}
                x={x}
                y={y}
                width={48}
                height={48}
                rx={10}
                fill="var(--cine-surface)"
                stroke="var(--cine-mint)"
                strokeWidth={1.6}
              />
              <circle
                className="tenant-node svc-anim"
                style={{ animationDelay: delay }}
                cx={x + 24}
                cy={y + 24}
                r={7}
                fill="var(--cine-blue)"
                stroke="var(--cine-bg)"
                strokeWidth={2}
              />
            </g>
          )
        })}
      </g>
    </Visual>
  )
}

function EnterpriseVisual() {
  // departments link to a central hub
  const depts = [
    { x: 60, y: 70 }, { x: 250, y: 40 }, { x: 440, y: 70 },
    { x: 40, y: 210 }, { x: 480, y: 210 },
    { x: 60, y: 340 }, { x: 440, y: 340 },
  ]
  const hub = { x: 280, y: 195 }
  return (
    <Visual>
      <g className="svc-dept">
        {depts.map((d) => (
          <line
            key={`${d.x}-${d.y}`}
            className="svc-anim"
            x1={hub.x}
            y1={hub.y}
            x2={d.x + 44}
            y2={d.y + 22}
            stroke="var(--cine-blue)"
            strokeWidth={1.6}
            strokeDasharray={260}
          />
        ))}
        {depts.map((d) => (
          <rect
            key={`${d.x}-${d.y}`}
            className="dept svc-anim"
            x={d.x}
            y={d.y}
            width={88}
            height={44}
            rx={9}
            fill="var(--cine-surface)"
            stroke="var(--cine-mint)"
            strokeWidth={1.6}
          />
        ))}
        <circle className="hub svc-anim" cx={hub.x} cy={hub.y} r={20} fill="var(--cine-core)" stroke="var(--cine-bg)" strokeWidth={2.5} />
      </g>
    </Visual>
  )
}

function StillVisual({ service }: { service: Service }) {
  return (
    <Visual>
      <rect x={232} y={162} width={96} height={96} rx={22} fill="var(--cine-surface)" stroke="var(--cine-mint)" strokeWidth={2} />
      <foreignObject x={256} y={186} width={48} height={48}>
        <div className="flex h-full w-full items-center justify-center text-mint-600 dark:text-mint-400">
          <service.icon className="h-12 w-12" aria-hidden="true" />
        </div>
      </foreignObject>
    </Visual>
  )
}

const ANIMATED: Record<string, () => React.ReactElement> = {
  saas: TenantsVisual,
  enterprise: EnterpriseVisual,
}

const MOCKUPS: Record<string, () => React.ReactElement> = {
  'custom-software': CustomSoftwareMockup,
  cybersecurity: CybersecurityMockup,
}

export function hasServiceMockup(service: Service): boolean {
  return service.id in MOCKUPS
}

export function ServiceVisual({ service }: { service: Service }) {
  const Mockup = MOCKUPS[service.id]
  if (Mockup) return <Mockup />
  const Animated = ANIMATED[service.id]
  return Animated ? <Animated /> : <StillVisual service={service} />
}
