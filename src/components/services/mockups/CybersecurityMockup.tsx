import { CheckIcon, MockupWindow, SevChip, SpinnerIcon } from './MockupKit'

const FINDINGS = [
  { level: 'crit' as const, title: 'Exposed .env file in public bucket', asset: 'assets/prod/.env', status: 'Open', cls: 'is-open' },
  { level: 'high' as const, title: 'Legacy TLS 1.0 cipher enabled', asset: 'api-legacy.softlink…', status: 'Open', cls: 'is-open' },
  { level: 'high' as const, title: 'No rate limit on /login endpoint', asset: 'auth.softlinksolution.org', status: 'Open', cls: 'is-open' },
  { level: 'med' as const, title: 'Verbose errors leak stack traces', asset: 'app/error handler', status: 'Review', cls: 'is-review', aux: true },
  { level: 'low' as const, title: 'Content-Security-Policy not set', asset: 'www.softlinksolution.org', status: 'Fixed', cls: 'is-fixed', aux: true },
]

const SEV_LABEL: Record<string, string> = {
  crit: 'Critical',
  high: 'High',
  med: 'Medium',
  low: 'Low',
}

export function CybersecurityMockup() {
  return (
    <MockupWindow
      title="Security Center"
      badge={
        <span className="svc-mock__badge svc-mock__live">
          <i className="svc-anim" />
          Scan #4471
        </span>
      }
      bodyClass="svc-mock__body--sec"
    >
      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Scan progress</span>
          <span className="svc-mock__card-pct">68%</span>
        </div>
        <div className="svc-mock__track">
          <div className="svc-mock__fill svc-anim" />
        </div>
        <div className="svc-mock__stats">
          <div className="svc-mock__stat">
            <b>12,483</b>
            <span>files scanned</span>
          </div>
          <div className="svc-mock__stat">
            <b>6</b>
            <span>agents</span>
          </div>
          <div className="svc-mock__stat">
            <b>02:14</b>
            <span>elapsed</span>
          </div>
        </div>
        <ul className="svc-mock__checks">
          <li className="svc-mock__check">
            <CheckIcon />
            Dependencies · 1,284 checked
          </li>
          <li className="svc-mock__check">
            <CheckIcon />
            Secrets · no leaks found
          </li>
          <li className="svc-mock__check is-scanning">
            <SpinnerIcon />
            Headers · scanning…
          </li>
        </ul>
      </section>

      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Findings</span>
          <div className="svc-mock__filters">
            <span className="is-on">All 18</span>
            <span>Crit 2</span>
            <span>High 5</span>
            <span>Med 8</span>
            <span>Low 3</span>
          </div>
        </div>
        <div className="svc-mock__findings">
          {FINDINGS.map((f) => (
            <div key={f.title} className={`svc-mock__finding${f.aux ? ' svc-mock__finding--aux' : ''}`}>
              <SevChip level={f.level}>{SEV_LABEL[f.level]}</SevChip>
              <div className="svc-mock__finding-text">
                <span className="t">{f.title}</span>
                <span className="a">{f.asset}</span>
              </div>
              <span className={`svc-mock__finding-status ${f.cls}`}>{f.status}</span>
            </div>
          ))}
          <div className="svc-mock__scanline svc-anim" />
        </div>
      </section>
    </MockupWindow>
  )
}
