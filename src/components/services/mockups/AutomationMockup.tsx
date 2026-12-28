import { CheckIcon, MockupWindow } from './MockupKit'

const STEPS = [
  { n: '01', name: 'Order received', sub: 'Webhook · shopify', state: 'done', dur: '0.2s' },
  { n: '02', name: 'Validate & price', sub: 'Rules engine · 14 checks', state: 'done', dur: '1.4s' },
  { n: '03', name: 'Charge payment', sub: 'Stripe · idempotent', state: 'live', dur: 'running' },
  { n: '04', name: 'Fulfil & notify', sub: 'Warehouse + SMS', state: 'wait', dur: 'queued' },
]

const LOG = [
  { t: '09:41:02', msg: 'Order #8831 validated — 14/14 checks passed', ok: true },
  { t: '09:41:03', msg: 'Price lock applied · USD 214.00', ok: true },
  { t: '09:41:04', msg: 'Payment intent created · stripe_pi_9f2', ok: true },
  { t: '09:41:07', msg: 'Retry scheduled · attempt 2 of 3', ok: false },
]

export function AutomationMockup() {
  return (
    <MockupWindow
      title="Flow builder — order-fulfilment"
      badge={<span className="svc-mock__badge svc-mock__live"><i className="svc-anim" />Live run</span>}
      bodyClass="svc-mock__body--auto"
    >
      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Workflow</span>
          <span className="svc-mock__card-sub">runs automatically · 0 manual steps</span>
        </div>
        <div className="svc-mock__flow">
          {STEPS.map((s) => (
            <div key={s.n} className={`svc-mock__wstep is-${s.state} svc-anim`}>
              <span className={`svc-mock__wnum${s.state === 'live' ? ' svc-anim' : ''}`}>{s.state === 'done' ? <CheckIcon /> : s.n}</span>
              <div style={{ minWidth: 0 }}>
                <div className="t">{s.name}</div>
                <div className="s">{s.sub}</div>
              </div>
              <span className="dur">{s.dur}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Activity log</span>
          <span className="svc-mock__card-sub">run #2214</span>
        </div>
        <div style={{ overflow: 'hidden' }}>
          {LOG.map((l) => (
            <div key={l.t} className="svc-mock__log-row svc-anim">
              {l.ok ? <span className="ok"><CheckIcon /></span> : <span className="svc-mock__chip svc-mock__chip--warn" style={{ padding: '.1em .5em' }}>retry</span>}
              <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.msg}</span>
              <time>{l.t}</time>
            </div>
          ))}
        </div>
      </section>
    </MockupWindow>
  )
}
