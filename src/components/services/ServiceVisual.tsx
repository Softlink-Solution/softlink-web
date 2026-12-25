import type { Service } from '../../config/services'

const VB_W = 560
const VB_H = 420

function Visual({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

function AssembleVisual() {
  // 7 modules assemble into a custom shape, then drift apart
  const blocks = [
    { x: 200, y: 130, w: 160, h: 90, r: -4, sx: -140, sy: -90, sr: -18 },
    { x: 230, y: 200, w: 110, h: 100, r: 3, sx: 150, sy: -70, sr: 14 },
    { x: 120, y: 190, w: 80, h: 80, r: -6, sx: -170, sy: 60, sr: -22 },
    { x: 360, y: 190, w: 80, h: 80, r: 5, sx: 170, sy: 60, sr: 20 },
    { x: 140, y: 90, w: 70, h: 60, r: 8, sx: -90, sy: -120, sr: 30 },
    { x: 350, y: 90, w: 70, h: 60, r: -8, sx: 100, sy: -110, sr: -26 },
    { x: 245, y: 115, w: 70, h: 55, r: 0, sx: 0, sy: -140, sr: 10 },
  ]
  return (
    <Visual>
      {blocks.map((b, i) => (
        <rect
          key={i}
          className="svc-block svc-anim"
          x={b.x}
          y={b.y}
          width={b.w}
          height={b.h}
          rx={12}
          fill="var(--cine-surface)"
          stroke="var(--cine-mint)"
          strokeWidth={2}
          style={{ '--sx': `${b.sx}px`, '--sy': `${b.sy}px`, '--sr': `${b.r}deg` } as React.CSSProperties}
        />
      ))}
    </Visual>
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
  'custom-software': AssembleVisual,
  saas: TenantsVisual,
  enterprise: EnterpriseVisual,
}

export function ServiceVisual({ service }: { service: Service }) {
  const Animated = ANIMATED[service.id]
  return Animated ? <Animated /> : <StillVisual service={service} />
}
