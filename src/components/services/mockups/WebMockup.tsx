import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/useReducedMotion'
import { MockupWindow, SevChip, type SevLevel } from './MockupKit'

const LOOP = 6000
const COUNT_MS = 1400
const BUMP_MS = 3900

const REV = { base: 48250, bumped: 49490 }
const ORDERS = { base: 1284, bumped: 1285 }
const VISITORS = 9610

const easeOut = (p: number) => 1 - Math.pow(1 - p, 3)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a))
const fmt = (n: number) => n.toLocaleString('en-US')

type Order = { name: string; sub: string; amount: string; status: string; level: SevLevel }

const TABLE_ORDERS: Order[] = [
  { name: 'Sara Ali', sub: 'NW-2041 · 2 items', amount: '$1,240', status: 'Paid', level: 'ok' },
  { name: 'Omar Farah', sub: 'NW-2040 · 1 item', amount: '$860', status: 'Shipped', level: 'low' },
  { name: 'Hodan Warsame', sub: 'NW-2039 · 4 items', amount: '$2,150', status: 'Paid', level: 'ok' },
  { name: 'Abdi Jama', sub: 'NW-2038 · 1 item', amount: '$430', status: 'Pending', level: 'med' },
]

const NEW_ORDER: Order = { name: 'Ifrah Ahmed', sub: 'NW-2042 · 3 items', amount: '$1,240', status: 'Paid', level: 'ok' }

type PhoneOrder = { name: string; sub: string; amount: string; status: 'Paid' | 'Shipped' | 'Pending' }

const PHONE_ORDERS: PhoneOrder[] = [
  { name: 'Sara Ali', sub: 'NW-2041', amount: '$1,240', status: 'Paid' },
  { name: 'Omar Farah', sub: 'NW-2040', amount: '$860', status: 'Shipped' },
]

const PHONE_NEW_ORDER: PhoneOrder = { name: 'Ifrah Ahmed', sub: 'NW-2042', amount: '$1,240', status: 'Paid' }

const NAV = ['Overview', 'Orders', 'Products', 'Customers']

const CHART_PTS = [
  [16, 54.2],
  [73.6, 44.7],
  [131.2, 47.8],
  [188.8, 33],
  [246.4, 38.3],
  [304, 23.5],
] as const
const LINE_D = CHART_PTS.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ')
const AREA_D = `${LINE_D} L304,88 L16,88 Z`

const PHONE_CHART =
  'M4,30 L22,24 L40,27 L58,17 L76,21 L96,10 L96,38 L4,38 Z'
const PHONE_LINE = 'M4,30 L22,24 L40,27 L58,17 L76,21 L96,10'

function statText(t: number, base: number, bumped: number) {
  if (t >= BUMP_MS) {
    const p = easeOut(Math.min((t - BUMP_MS) / 800, 1))
    return Math.round(base + (bumped - base) * p)
  }
  return Math.round(base * easeOut(Math.min(t / COUNT_MS, 1)))
}

export function WebMockup() {
  const reduced = usePrefersReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const revRef = useRef<HTMLSpanElement>(null)
  const ordRef = useRef<HTMLSpanElement>(null)
  const visRef = useRef<HTMLSpanElement>(null)
  const prevRef = useRef<HTMLSpanElement>(null)
  const pordRef = useRef<HTMLSpanElement>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const areaRef = useRef<SVGPathElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const [bumped, setBumped] = useState(false)
  const bumpRef = useRef(false)

  useEffect(() => {
    if (reduced) return
    let raf = 0
    let elapsed = 0
    let last = performance.now()

    const tick = (now: number) => {
      const dt = now - last
      last = now

      const el = rootRef.current
      const cine = el?.closest('.svc-cine')
      const visual = el?.closest('.svc-visual')
      const acc = el?.closest('.svc-acc__item')
      const live =
        (!cine || cine.classList.contains('in-view')) &&
        (!visual || visual.classList.contains('is-active')) &&
        (!acc || acc.classList.contains('is-open'))

      if (live && el) {
        elapsed = (elapsed + dt) % LOOP
        const rv = statText(elapsed, REV.base, REV.bumped)
        const ov = statText(elapsed, ORDERS.base, ORDERS.bumped)
        if (revRef.current) revRef.current.textContent = `$${fmt(rv)}`
        if (ordRef.current) ordRef.current.textContent = fmt(ov)
        if (visRef.current) visRef.current.textContent = fmt(Math.round(VISITORS * easeOut(Math.min(elapsed / COUNT_MS, 1))))
        if (prevRef.current) prevRef.current.textContent = `$${fmt(rv)}`
        if (pordRef.current) pordRef.current.textContent = `${fmt(ov)} orders`

        // chart draws L→R (1.2s–2.9s), fades out before loop wraps
        const draw = seg(elapsed, 1200, 2900)
        const fade = 1 - seg(elapsed, 5450, LOOP)
        if (lineRef.current) {
          lineRef.current.style.strokeDashoffset = String(1 - draw)
          lineRef.current.style.opacity = String(fade)
        }
        if (areaRef.current) {
          areaRef.current.style.opacity = String(seg(elapsed, 1500, 2500) * fade * 0.22)
        }
        // new order row slides in (2.8s–3.4s), exits before wrap
        const rin = seg(elapsed, 2800, 3400)
        const rout = seg(elapsed, 5600, LOOP)
        if (rowRef.current) {
          rowRef.current.style.opacity = String(rin * (1 - rout))
          rowRef.current.style.transform = `translateX(${((1 - rin) * -1.6 + rout * 0.9).toFixed(3)}em)`
        }
        const b = elapsed >= BUMP_MS
        if (b !== bumpRef.current) {
          bumpRef.current = b
          setBumped(b)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  const phoneOrders: PhoneOrder[] = reduced || bumped ? [PHONE_NEW_ORDER, PHONE_ORDERS[0]] : PHONE_ORDERS

  return (
    <MockupWindow
      title="Northwind Market — store dashboard"
      badge={
        <span className="svc-mock__badge svc-mock__live">
          <i className="svc-anim" />
          Live
        </span>
      }
      bodyClass="svc-mock__body--web svc-mock--web"
    >
      <div className="svc-mock__scene" ref={rootRef}>
        <div className="svc-mock__webbrowser">
          <aside className="svc-mock__sidebar">
            <div className="svc-mock__sb-logo">
              <i />
              Northwind
            </div>
            {NAV.map((n) => (
              <span key={n} className={`svc-mock__sb-item${n === 'Overview' ? ' is-active' : ''}`}>
                <i />
                {n}
              </span>
            ))}
          </aside>

          <div className="svc-mock__webmain">
            <div className="svc-mock__wstats">
              <div className="svc-mock__wstat">
                <span className="lb">Revenue</span>
                <span className="vl" ref={revRef}>
                  {reduced ? `$${fmt(REV.bumped)}` : `$${fmt(REV.base)}`}
                </span>
                <span className="dl">+$1,240 today</span>
              </div>
              <div className="svc-mock__wstat">
                <span className="lb">Orders</span>
                <span className="vl" ref={ordRef}>
                  {reduced ? fmt(ORDERS.bumped) : fmt(ORDERS.base)}
                </span>
                <span className="dl">+38 today</span>
              </div>
              <div className="svc-mock__wstat">
                <span className="lb">Visitors</span>
                <span className="vl" ref={visRef}>
                  {fmt(VISITORS)}
                </span>
                <span className="dl">+12% this week</span>
              </div>
            </div>

            <div className="svc-mock__wchart">
              <div className="svc-mock__wchart-head">
                <span className="t">Revenue</span>
                <span className="s">Jan – Jun 2025 · all channels</span>
              </div>
              <div className="svc-mock__wchart-plot">
                <svg viewBox="0 0 320 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                  {[88, 51, 14].map((y) => (
                    <line key={y} x1="8" y1={y} x2="312" y2={y} stroke="var(--mock-border-soft)" strokeWidth="1" />
                  ))}
                  <text x="8" y="92" fontSize="8" fill="var(--mock-faint)">Jan</text>
                  <text x="73.6" y="92" fontSize="8" fill="var(--mock-faint)" textAnchor="middle">Feb</text>
                  <text x="131.2" y="92" fontSize="8" fill="var(--mock-faint)" textAnchor="middle">Mar</text>
                  <text x="188.8" y="92" fontSize="8" fill="var(--mock-faint)" textAnchor="middle">Apr</text>
                  <text x="246.4" y="92" fontSize="8" fill="var(--mock-faint)" textAnchor="middle">May</text>
                  <text x="304" y="92" fontSize="8" fill="var(--mock-faint)" textAnchor="middle">Jun</text>
                  <text x="8" y="91" fontSize="8" fill="var(--mock-faint)">$0</text>
                  <text x="8" y="54" fontSize="8" fill="var(--mock-faint)">$35k</text>
                  <text x="8" y="17" fontSize="8" fill="var(--mock-faint)">$70k</text>
                  <path
                    ref={areaRef}
                    className="svc-mock__warea"
                    d={AREA_D}
                    style={reduced ? undefined : { opacity: 0 }}
                  />
                  <path
                    ref={lineRef}
                    className="svc-mock__wline"
                    pathLength={1}
                    d={LINE_D}
                    style={reduced ? undefined : { strokeDashoffset: 1, opacity: 0 }}
                  />
                </svg>
              </div>
            </div>

            <div className="svc-mock__worders">
              <div className="svc-mock__worders-head">
                <span className="t">Recent orders</span>
                <span className="s">View all</span>
              </div>
              <div className="svc-mock__wthead">
                <span>Customer</span>
                <span>Amount</span>
                <span>Status</span>
              </div>
              <div
                ref={rowRef}
                className="svc-mock__wnewrow"
                style={reduced ? undefined : { opacity: 0, transform: 'translateX(-1.6em)' }}
              >
                <span className="nm">
                  {NEW_ORDER.name}
                  <small>{' · '}{NEW_ORDER.sub}</small>
                </span>
                <span className="amt">{NEW_ORDER.amount}</span>
                <SevChip level={NEW_ORDER.level}>{NEW_ORDER.status}</SevChip>
              </div>
              {TABLE_ORDERS.map((o) => (
                <div key={o.name} className="svc-mock__wrow">
                  <span className="nm">
                    {o.name}
                    <small>{' · '}{o.sub}</small>
                  </span>
                  <span className="amt">{o.amount}</span>
                  <SevChip level={o.level}>{o.status}</SevChip>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="svc-mock__webphone">
          <div className="svc-mock__wp-notch" />
          <div className="svc-mock__wp-body">
            <div className="svc-mock__wp-brand">
              <b>Northwind Market</b>
              <span>Store dashboard</span>
            </div>
            <div className="svc-mock__wp-rev">
              <span className="lb">Revenue today</span>
              <span className="vl" ref={prevRef}>
                {reduced ? `$${fmt(REV.bumped)}` : `$${fmt(REV.base)}`}
              </span>
              <span className="lb" ref={pordRef} style={{ display: 'block', marginTop: '.15em' }}>
                {reduced ? `${fmt(ORDERS.bumped)} orders` : `${fmt(ORDERS.base)} orders`}
              </span>
            </div>
            <div className="svc-mock__wp-chart">
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                <path d={PHONE_CHART} fill="var(--mock-accent-soft)" opacity=".5" />
                <path d={PHONE_LINE} fill="none" stroke="var(--mock-accent-strong)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="svc-mock__wp-orders">
              <span className="h">Latest orders</span>
              {phoneOrders.map((o, i) => (
                <div key={o.name} className={`svc-mock__wp-order${i === 0 && bumped ? ' is-new svc-anim' : ''}`}>
                  <span className="nm">
                    <b>{o.name}</b>
                    <span>
                      {o.sub} · {o.amount}
                    </span>
                  </span>
                  <span className="rt">
                    <span className={`st ${o.status === 'Paid' ? 'is-paid' : o.status === 'Shipped' ? 'is-ship' : 'is-pend'}`}>{o.status}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MockupWindow>
  )
}
