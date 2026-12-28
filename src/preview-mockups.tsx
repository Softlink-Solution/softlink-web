import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import './styles/index.css'
import './styles/methodology-cine.css'
import './styles/services-cine.css'
import './styles/services-mockups.css'
import './styles/theme-dark.css'
import { services } from './config/services'
import { ServiceVisual, hasServiceMockup } from './components/services/ServiceVisual'

function Stage({ label, service }: { label: string; service: (typeof services)[number] }) {
  const mock = hasServiceMockup(service)
  return (
    <div style={{ marginBottom: '3rem' }}>
      <p
        style={{
          font: '600 12px Inter, sans-serif',
          letterSpacing: '.08em',
          textTransform: 'uppercase',
          color: 'var(--cine-muted)',
          marginBottom: '1rem',
        }}
      >
        {label}
      </p>
      <div className="svc-cine in-view">
        <div className="svc-visuals" style={{ position: 'relative', minHeight: mock ? '26rem' : '22rem' }}>
          <div className="svc-visual is-active">
            <div className={`svc-visual-frame${mock ? ` svc-visual-frame--mock${service.id === 'web' ? ' svc-visual-frame--tall' : ''}` : ''}`}>
              <ServiceVisual service={service} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const params = new URLSearchParams(location.search)
const only = params.get('only')
const debug = params.get('debug') === '1'
const shown = only ? services.filter((s) => s.id === only) : services

function DebugOverlay() {
  useEffect(() => {
    const run = () => {
      const root = document.querySelector('.svc-mock--web')?.closest('.svc-mock')
      const out: string[] = []
      if (!root) {
        out.push('NO WEB MOCKUP FOUND')
      } else {
        const phone = root.querySelector<HTMLElement>('.svc-mock__webphone')
        const pr = phone?.getBoundingClientRect()
        const browser = root.querySelector<HTMLElement>('.svc-mock__webbrowser')
        const scene = root.querySelector<HTMLElement>('.svc-mock__scene')
        const sr = scene?.getBoundingClientRect()
        const chain = ['.svc-mock', '.svc-mock__body', '.svc-mock__scene', '.svc-mock__webbrowser', '.svc-mock__webmain', '.svc-mock__wstats', '.svc-mock__wchart', '.svc-mock__wchart-plot', '.svc-mock__worders']
          .map((sel) => {
            const el = root.parentElement?.closest('.svc-mock')?.querySelector(sel) ?? root.querySelector(sel)
            const r = el?.getBoundingClientRect()
            return `${sel.split('__').pop()}:${r ? r.height.toFixed(0) : '?'}`
          })
          .join(' ')
        if (pr && sr) {
          const overlap = Math.max(0, Math.min(pr.right, (browser?.getBoundingClientRect().right ?? 0)) - Math.max(pr.left, (browser?.getBoundingClientRect().left ?? 0)))
          out.push(`sceneW=${sr.width.toFixed(0)} phoneOverlapPx=${overlap.toFixed(1)} overlapPct=${((overlap / sr.width) * 100).toFixed(1)}%`)
          out.push(`phone ${pr.width.toFixed(0)}x${pr.height.toFixed(0)} @left=${pr.left.toFixed(0)} browserRight=${browser?.getBoundingClientRect().right.toFixed(0)}`)
          out.push(`chain ${chain}`)
        }
        const targets = browser?.querySelectorAll<HTMLElement>(
          '.svc-mock__wstat, .svc-mock__wchart, .svc-mock__worders, .svc-mock__wrow, .svc-mock__wnewrow, .svc-mock__sidebar',
        ) ?? []
        targets.forEach((el) => {
          const r = el.getBoundingClientRect()
          const cls = el.className
          if (pr && r.left < pr.right - 1 && r.right > pr.left + 1 && r.top < pr.bottom - 1 && r.bottom > pr.top + 1) {
            const ix = Math.max(0, Math.min(r.right, pr.right) - Math.max(r.left, pr.left))
            const iy = Math.max(0, Math.min(r.bottom, pr.bottom) - Math.max(r.top, pr.top))
            out.push(`OVERLAP ${cls} by ${ix.toFixed(0)}x${iy.toFixed(0)}px`)
          }
          if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) {
            out.push(`CLIP ${cls} sw=${el.scrollWidth} cw=${el.clientWidth} sh=${el.scrollHeight} ch=${el.clientHeight}`)
          }
        })
        const texts = root.querySelectorAll<HTMLElement>('.svc-mock__webmain *')
        texts.forEach((el) => {
          if (el.children.length === 0 && el.textContent?.trim()) {
            const clipped = el.scrollWidth > el.clientWidth + 1
            if (clipped) out.push(`TEXTCLIP "${el.textContent.trim().slice(0, 30)}" ${el.className} sw=${el.scrollWidth} cw=${el.clientWidth}`)
          }
        })
      }
      const pre = document.getElementById('layout-debug')
      if (pre) pre.textContent = out.join('\n') || 'NO ISSUES'
    }
    const t = setTimeout(run, 400)
    return () => clearTimeout(t)
  }, [])
  return <pre id="layout-debug" style={{ font: '11px monospace', color: '#0f0', background: '#111', padding: '1rem', whiteSpace: 'pre-wrap' }} />
}

createRoot(document.getElementById('root')!).render(
  <div className="mx-auto max-w-3xl px-6 py-10">
    {debug && <DebugOverlay />}
    {shown.map((s) => (
      <Stage key={s.id} label={s.title} service={s} />
    ))}
  </div>
)
