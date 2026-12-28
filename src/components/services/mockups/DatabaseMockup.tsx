import { MockupWindow } from './MockupKit'

const TABLES = [
  {
    name: 'users',
    cols: [
      { n: 'id', t: 'uuid', pk: true },
      { n: 'email', t: 'text' },
      { n: 'created_at', t: 'timestamptz' },
    ],
    rows: '48.2k',
  },
  {
    name: 'orders',
    cols: [
      { n: 'id', t: 'uuid', pk: true },
      { n: 'user_id', t: 'uuid', fk: true },
      { n: 'total', t: 'numeric' },
      { n: 'status', t: 'text' },
    ],
    rows: '1.1M',
  },
  {
    name: 'products',
    cols: [
      { n: 'id', t: 'uuid', pk: true },
      { n: 'sku', t: 'text' },
      { n: 'price', t: 'numeric' },
    ],
    rows: '8.4k',
  },
  {
    name: 'order_items',
    cols: [
      { n: 'id', t: 'uuid', pk: true },
      { n: 'order_id', t: 'uuid', fk: true },
      { n: 'product_id', t: 'uuid', fk: true },
      { n: 'qty', t: 'int' },
    ],
    rows: '3.6M',
  },
]

const QUERIES = [
  { q: 'SELECT * FROM orders WHERE user_id = $1', ms: '4ms', fast: true },
  { q: 'SELECT o.*, u.email FROM orders o JOIN users u …', ms: '11ms', fast: true },
  { q: 'SELECT product_id, SUM(qty) FROM order_items GROUP BY 1', ms: '86ms', fast: false },
  { q: 'ANALYZE orders; VACUUM (ANALYZE) order_items', ms: '1.2s', fast: false },
]

export function DatabaseMockup() {
  return (
    <MockupWindow
      title="Schema — analytics-db"
      badge={
        <span className="svc-mock__badge svc-mock__live">
          <i className="svc-anim" />
          PostgreSQL 16
        </span>
      }
      bodyClass="svc-mock__body--db"
    >
      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Linked tables</span>
          <span className="svc-mock__card-sub">FK relations indexed</span>
        </div>
        <div className="svc-mock__schema">
          {TABLES.map((t) => (
            <div key={t.name} className="svc-mock__table svc-anim">
              <div className="svc-mock__table-head">
                <i />
                {t.name}
                <span>{t.rows} rows</span>
              </div>
              <div className="svc-mock__tcols">
                {t.cols.map((c) => (
                  <div key={c.n} className={`svc-mock__tcol${c.pk ? ' is-pk' : ''}${c.fk ? ' is-fk' : ''}`}>
                    <span className="cn">{c.n}</span>
                    <span className="ct">{c.t}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <span className="svc-mock__rel svc-anim" style={{ left: '46%', top: '38%' }}>1 → N</span>
          <span className="svc-mock__rel svc-anim" style={{ left: '46%', top: '70%' }}>N → M</span>
        </div>
      </section>

      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Live queries</span>
          <span className="svc-mock__card-sub">pg_stat_activity</span>
        </div>
        <div style={{ overflow: 'hidden' }}>
          {QUERIES.map((q) => (
            <div key={q.q} className="svc-mock__query svc-anim">
              <span className="q">{q.q}</span>
              <span className={`ms ${q.fast ? 'is-fast' : 'is-slow'}`}>{q.ms}</span>
            </div>
          ))}
        </div>
      </section>
    </MockupWindow>
  )
}
