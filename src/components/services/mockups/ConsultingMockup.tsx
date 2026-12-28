import { Chip, Kpi, MockupWindow } from './MockupKit'

const TICKETS = [
  { id: '#4821', subj: 'Login fails after SSO update', prio: 'high' as const, who: 'AK', tone: 'crit' as const, status: 'Open' },
  { id: '#4820', subj: 'Invoice PDF missing logo', prio: 'med' as const, who: 'FN', tone: undefined, status: 'In progress' },
  { id: '#4819', subj: 'API rate limit question', prio: 'low' as const, who: 'HM', tone: 'info' as const, status: 'Open' },
  { id: '#4817', subj: 'Dashboard loads slowly on 3G', prio: 'med' as const, who: 'DO', tone: undefined, status: 'Waiting' },
]

const CHANNELS = [38, 55, 42, 70, 62, 85, 74]

export function ConsultingMockup() {
  return (
    <MockupWindow
      title="Support desk — this week"
      badge={<span className="svc-mock__badge svc-mock__live"><i className="svc-anim" />4 open</span>}
      bodyClass="svc-mock__body--tix"
    >
      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Ticket queue</span>
          <Chip>sorted by SLA</Chip>
        </div>
        <ul className="svc-mock__list">
          {TICKETS.map((t) => (
            <li key={t.id} className={`svc-mock__row${t.id === '#4821' ? ' is-hot svc-anim' : ''}`}>
              <span className="svc-mock__card-sub" style={{ width: '3.2em', flex: 'none', fontFamily: 'ui-monospace, monospace' }}>{t.id}</span>
              <div className="svc-mock__row-main">
                <span className="t">{t.subj}</span>
                <span className="s">assigned · {t.who === 'AK' ? 'Amina K.' : t.who === 'FN' ? 'Farah N.' : t.who === 'HM' ? 'Hodan M.' : "Du'a O."}</span>
              </div>
              <Chip tone={t.tone}>{t.prio === 'high' ? 'High' : t.prio === 'med' ? 'Medium' : 'Low'}</Chip>
              <span className={`svc-mock__finding-status ${t.status === 'Open' ? 'is-open' : t.status === 'In progress' ? 'is-review' : 'is-fixed'}`}>{t.status}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Response metrics</span>
          <span className="svc-mock__card-sub">last 7 days</span>
        </div>
        <div className="svc-mock__kpis">
          <Kpi value="12m" label="avg first reply" />
          <Kpi value="4.8" label="CSAT" />
          <Kpi value="96%" label="SLA met" />
        </div>
        <div className="svc-mock__card-head" style={{ marginTop: 'auto' }}>
          <span className="svc-mock__card-title">Tickets by day</span>
        </div>
        <div className="svc-mock__bars-sm">
          {CHANNELS.map((h, i) => (
            <i key={i} className={`${h > 75 ? 'hot' : ''} svc-anim`.trim()} style={{ height: `${h}%` }} />
          ))}
        </div>
      </section>
    </MockupWindow>
  )
}
