import { ArrowRight } from 'lucide-react'
import { MockupWindow } from './MockupKit'

const JSON_LINES: { cls: string; text: string }[] = [
  { cls: 'jp', text: '{' },
  { cls: '', text: '  ' },
  { cls: 'jk', text: '"id"' },
  { cls: 'jp', text: ': ' },
  { cls: 'js', text: '"ord_9f27c1"' },
  { cls: 'jp', text: ',' },
  { cls: '', text: '\n  ' },
  { cls: 'jk', text: '"status"' },
  { cls: 'jp', text: ': ' },
  { cls: 'jb', text: '"fulfilled"' },
  { cls: 'jp', text: ',' },
  { cls: '', text: '\n  ' },
  { cls: 'jk', text: '"total"' },
  { cls: 'jp', text: ': ' },
  { cls: 'jn', text: '214.00' },
  { cls: 'jp', text: ',' },
  { cls: '', text: '\n  ' },
  { cls: 'jk', text: '"items"' },
  { cls: 'jp', text: ': [' },
  { cls: '', text: '\n    { ' },
  { cls: 'jk', text: '"sku"' },
  { cls: 'jp', text: ': ' },
  { cls: 'js', text: '"SLK-204"' },
  { cls: 'jp', text: ', ' },
  { cls: 'jk', text: '"qty"' },
  { cls: 'jp', text: ': ' },
  { cls: 'jn', text: '2' },
  { cls: 'jp', text: ' }' },
  { cls: '', text: '\n  ' },
  { cls: 'jp', text: '],' },
  { cls: '', text: '\n  ' },
  { cls: 'jk', text: '"shipped_at"' },
  { cls: 'jp', text: ': ' },
  { cls: 'js', text: '"2026-12-27T09:42:11Z"' },
  { cls: '', text: '\n' },
  { cls: 'jp', text: '}' },
]

export function ApiMockup() {
  return (
    <MockupWindow
      title="REST client — api.softlinksolution.org"
      badge={<span className="svc-mock__badge svc-mock__live"><i className="svc-anim" />Connected</span>}
      bodyClass="svc-mock__body--api"
    >
      <div className="svc-mock__req">
        <span className="svc-mock__method">POST</span>
        <span className="url">/v1/orders · Authorization: Bearer sk_live_… · 201 Created</span>
        <ArrowRight className="arrow svc-anim" style={{ width: '1.4em', height: '1.4em', flex: 'none' }} />
      </div>

      <section className="svc-mock__card" style={{ overflow: 'hidden' }}>
        <div className="svc-mock__resp-head">
          <span className="code">200 OK</span>
          <span className="ct">84 ms · application/json · UTF-8</span>
          <span style={{ marginLeft: 'auto' }} className="svc-mock__chip">idempotent</span>
        </div>
        <div className="svc-mock__json">
          {JSON_LINES.map((t, i) =>
            t.cls ? (
              <span key={i} className={t.cls}>{t.text}</span>
            ) : (
              <span key={i}>{t.text}</span>
            )
          )}
          <span className="svc-mock__caret svc-anim" />
          <div className="svc-mock__scanline svc-anim" />
        </div>
      </section>
    </MockupWindow>
  )
}
