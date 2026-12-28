import { Chip, Kpi, MockupWindow } from './MockupKit'

const TENANTS = [
  { name: 'Hargeisa Foods', plan: 'Pro', tone: 'accent' as const, status: 'Active', usage: 82 },
  { name: 'SomTel Logistics', plan: 'Enterprise', tone: 'info' as const, status: 'Active', usage: 64 },
  { name: 'Awdal Traders', plan: 'Starter', tone: undefined, status: 'Trial', usage: 23 },
  { name: 'Borama Health', plan: 'Pro', tone: 'accent' as const, status: 'Past due', usage: 91 },
]

const DAYS = [38, 52, 47, 66, 58, 74, 69, 81, 62, 88, 77, 95]

export function SaasMockup() {
  return (
    <MockupWindow
      title="Acme Analytics — dashboard"
      badge={<Chip tone="accent">Growth plan</Chip>}
      bodyClass="svc-mock__body--saas"
    >
      <section className="svc-mock__card">
        <div className="svc-mock__plan">
          <div>
            <b>Growth</b>
            <span className="svc-mock__card-sub"> · $49 / seat / mo</span>
          </div>
          <Chip tone="ok">Renews Feb 12</Chip>
        </div>
        <div className="svc-mock__kpis">
          <Kpi value="$4,218" label="MRR" />
          <Kpi value="86 / 100" label="seats used" />
          <Kpi value="1.2M" label="API calls / mo" />
        </div>
        <div className="svc-mock__meter">
          <i style={{ width: '86%' }} />
        </div>
        <div className="svc-mock__card-head" style={{ marginTop: 'auto' }}>
          <span className="svc-mock__card-title">Usage — last 12 days</span>
          <span className="svc-mock__card-sub">+18% vs last month</span>
        </div>
        <div className="svc-mock__bars-sm">
          {DAYS.map((h, i) => (
            <i key={i} className={`${h > 80 ? 'hot' : ''} svc-anim`.trim()} style={{ height: `${h}%` }} />
          ))}
        </div>
      </section>

      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Tenants</span>
          <Chip>4 active</Chip>
        </div>
        <ul className="svc-mock__list">
          {TENANTS.map((t) => (
            <li key={t.name} className="svc-mock__row">
              <span className="svc-mock__avatar">{t.name.slice(0, 1)}</span>
              <div className="svc-mock__row-main">
                <span className="t">{t.name}</span>
                <span className="svc-mock__meter" style={{ marginTop: '.3em' }}>
                  <i style={{ width: `${t.usage}%` }} />
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '.3em' }}>
                <Chip tone={t.tone}>{t.plan}</Chip>
                <span className="svc-mock__card-sub">{t.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </MockupWindow>
  )
}
