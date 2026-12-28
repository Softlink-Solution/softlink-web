import { Box, FlaskConical, Server, Rocket } from 'lucide-react'
import { Chip, MockupWindow } from './MockupKit'

const STAGES = [
  { icon: Box, name: 'Build', state: 'done' },
  { icon: FlaskConical, name: 'Test', state: 'done' },
  { icon: Server, name: 'Staging', state: 'done' },
  { icon: Rocket, name: 'Production', state: 'live' },
]

const SERVERS = [
  { name: 'web-01', region: 'eu-west-1 · 2 vCPU', pct: 34, ok: true },
  { name: 'web-02', region: 'eu-west-1 · 2 vCPU', pct: 41, ok: true },
  { name: 'api-01', region: 'us-east-1 · 4 vCPU', pct: 78, ok: true },
  { name: 'db-primary', region: 'eu-west-1 · 8 vCPU', pct: 62, ok: true },
  { name: 'cache-01', region: 'eu-west-1 · 1 vCPU', pct: 22, ok: false },
]

export function CloudMockup() {
  return (
    <MockupWindow
      title="Deploy pipeline — softlink-api"
      badge={<Chip tone="ok">All systems nominal</Chip>}
      bodyClass="svc-mock__body--cloud"
    >
      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Deploy #482</span>
          <Chip tone="accent">main → production</Chip>
        </div>
        <div className="svc-mock__pipe">
          {STAGES.map((s) => (
            <div key={s.name} className={`svc-mock__stage is-${s.state}`}>
              <span className={`ic${s.state === 'live' ? ' svc-anim' : ''}`}>
                <s.icon style={{ width: '1em', height: '1em' }} strokeWidth={2.2} />
              </span>
              <span className="n">{s.name}</span>
            </div>
          ))}
          <span className="svc-mock__packet svc-anim" />
        </div>
        <div className="svc-mock__deploy-meta">
          <span>commit a91f3c2 · by devin</span>
          <span>rolled out 2m ago · zero downtime</span>
        </div>
      </section>

      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Infrastructure</span>
          <Chip tone="ok">5 / 5 healthy</Chip>
        </div>
        <div style={{ overflow: 'hidden' }}>
          {SERVERS.map((s) => (
            <div key={s.name} className="svc-mock__srv">
              <span className={`svc-mock__dot svc-mock__dot--${s.ok ? 'ok' : 'warn'}`} />
              <div style={{ minWidth: 0 }}>
                <div className="nm">{s.name}</div>
                <div className="rg">{s.region}</div>
              </div>
              <span className="svc-mock__meter" style={{ margin: 0 }}>
                <i style={{ width: `${s.pct}%` }} />
              </span>
              <span className="pct">{s.pct}%</span>
            </div>
          ))}
        </div>
      </section>
    </MockupWindow>
  )
}
