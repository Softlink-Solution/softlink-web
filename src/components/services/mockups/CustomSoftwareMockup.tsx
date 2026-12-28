import { MockupWindow } from './MockupKit'

type Tok = 'kw' | 'str' | 'fn' | 'num' | 'com' | 'plain'

function L({ n, aux, parts }: { n: number; aux?: boolean; parts: [Tok, string][] }) {
  return (
    <div className={`svc-mock__cl${aux ? ' svc-mock__cl--aux' : ''}`}>
      <span className="svc-mock__cln">{n}</span>
      <span>
        {parts.map(([tok, text], i) =>
          tok === 'plain' ? (
            <span key={i}>{text}</span>
          ) : (
            <span key={i} className={`svc-mock__tok--${tok}`}>
              {text}
            </span>
          )
        )}
      </span>
    </div>
  )
}

const CODE: { n: number; aux?: boolean; parts: [Tok, string][] }[] = [
  { n: 1, parts: [['kw', 'import'], ['plain', ' { syncStock } '], ['kw', 'from'], ['str', " './sync'"]] },
  { n: 2, parts: [['plain', '']] },
  { n: 3, aux: true, parts: [['com', '// nightly warehouse sync']] },
  {
    n: 4,
    parts: [
      ['kw', 'export'],
      ['plain', ' '],
      ['kw', 'async'],
      ['plain', ' '],
      ['kw', 'function'],
      ['plain', ' '],
      ['fn', 'refresh'],
      ['plain', '('],
    ],
  },
  { n: 5, aux: true, parts: [['plain', '  warehouseId: string,']] },
  { n: 6, parts: [['plain', ') {']] },
  {
    n: 7,
    parts: [
      ['plain', '  '],
      ['kw', 'const'],
      ['plain', ' items = '],
      ['kw', 'await'],
      ['plain', ' db.'],
      ['fn', 'stock'],
    ],
  },
  {
    n: 8,
    aux: true,
    parts: [
      ['plain', '    .'],
      ['fn', 'where'],
      ['plain', '({ warehouseId })'],
    ],
  },
  {
    n: 9,
    parts: [
      ['plain', '  '],
      ['kw', 'const'],
      ['plain', ' delta = '],
      ['fn', 'computeDelta'],
      ['plain', '(items, '],
      ['num', 'snapshot'],
      ['plain', ')'],
    ],
  },
  {
    n: 10,
    parts: [
      ['plain', '  '],
      ['kw', 'await'],
      ['plain', ' db.stock.'],
      ['fn', 'apply'],
      ['plain', '(delta)'],
    ],
  },
  {
    n: 11,
    parts: [
      ['plain', '  '],
      ['kw', 'return'],
      ['plain', ' { updated: delta.length, at: '],
      ['fn', 'new Date'],
      ['plain', '() }'],
    ],
  },
  { n: 12, parts: [['plain', '}']] },
]

const BARS = [42, 68, 55, 82, 64, 92]

export function CustomSoftwareMockup() {
  return (
    <MockupWindow
      title="inventory.ts — Softlink Studio"
      badge={
        <span className="svc-mock__badge svc-mock__live">
          <i className="svc-anim" />
          Live preview
        </span>
      }
      bodyClass="svc-mock__body--code"
    >
      <section className="svc-mock__card">
        <div className="svc-mock__editor-tab">
          <i className="dot" />
          <span>src/inventory.ts</span>
          <span className="x">×</span>
        </div>
        <div className="svc-mock__code">
          {CODE.map((l) => (
            <L key={l.n} n={l.n} aux={l.aux} parts={l.parts} />
          ))}
          <span className="svc-mock__caret svc-anim" aria-hidden="true" />
        </div>
      </section>

      <section className="svc-mock__card">
        <div className="svc-mock__pv-bar">
          <span className="svc-mock__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="svc-mock__pv-url">preview.softlink…</span>
        </div>
        <div className="svc-mock__pv-body">
          <aside className="svc-mock__pv-side">
            <i />
            <i />
            <i />
            <i />
          </aside>
          <div className="svc-mock__pv-main">
            <div className="svc-mock__pv-title">
              <b>Stock levels</b>
              <span className="svc-mock__card-sub">Warehouse A</span>
            </div>
            <div className="svc-mock__pv-chips">
              <span>
                In stock <b>1,284</b>
              </span>
              <span>
                Low <b>37</b>
              </span>
              <span>
                Synced <b>2m ago</b>
              </span>
            </div>
            <div className="svc-mock__chart">
              {BARS.map((h, i) => (
                <span key={i} className="svc-mock__chart-bar svc-anim" style={{ height: `${h}%` }} />
              ))}
            </div>
            <span className="svc-mock__btn">Sync now</span>
          </div>
        </div>
      </section>
    </MockupWindow>
  )
}
