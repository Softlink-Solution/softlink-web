import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { MapPin, Maximize2, X } from 'lucide-react'
import { company } from '../../config/company'

const MAP_BASE = 'https://maps.google.com/maps?q=9.563312,44.052438&z=16'
const NEAR_MARGIN = '300px 0px'
const FAIL_MS = 10000

export function ContactMapLite({ size = 'phone' }: { size?: 'phone' | 'tablet' }) {
  const [near, setNear] = useState(false)
  const [explore, setExplore] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [retry, setRetry] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [boxReady, setBoxReady] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const mapBoxRef = useRef<HTMLDivElement>(null)
  const expandBtnRef = useRef<HTMLButtonElement>(null)
  const doneBtnRef = useRef<HTMLButtonElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const timerRef = useRef<number | undefined>(undefined)

  const mapSrc = `${MAP_BASE}&t=m&output=embed`
  const iframeKey = `retry-${retry}`

  // load the iframe only when Contact is near; gate button stagger on view
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setNear(true)
            io.disconnect()
          }
        }
      },
      { rootMargin: NEAR_MARGIN, threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // render the iframe only after its container has a measured size
  useEffect(() => {
    const el = mapBoxRef.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) setBoxReady(true)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])



  // failure watchdog — iframe onError is unreliable, so time-box the load
  useEffect(() => {
    if (!near || loaded || failed) return
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setFailed(true), FAIL_MS)
    return () => window.clearTimeout(timerRef.current)
  }, [near, loaded, failed, iframeKey])

  // lock page scroll while the expanded map is open
  useEffect(() => {
    if (!expanded) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [expanded])

  useEffect(() => {
    if (expanded) requestAnimationFrame(() => closeBtnRef.current?.focus())
  }, [expanded])

  const unlock = () => {
    setExplore(true)
    requestAnimationFrame(() => doneBtnRef.current?.focus())
  }
  const lock = () => {
    setExplore(false)
    requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>('.cmap-lite__explore-btn')?.focus())
  }

  const retryMap = () => {
    setFailed(false)
    setLoaded(false)
    setRetry((r) => r + 1)
  }

  const mapFrame = (inOverlay = false) => (
    <iframe
      key={iframeKey}
      src={mapSrc}
      title="Map showing the Softlink Solutions location in Hargeisa"
      loading={inOverlay ? 'eager' : 'lazy'}
      style={{ width: '100%', height: inOverlay ? '100%' : (size === 'tablet' ? '360px' : '300px') }}
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      onLoad={() => {
        window.clearTimeout(timerRef.current)
        setLoaded(true)
        setFailed(false)
      }}
      className={
        inOverlay
          ? 'h-full w-full flex-1 border-0'
          : `absolute inset-0 border-0 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`
      }
    />
  )

  return (
    <div
      ref={rootRef}
      className={`cmap-lite relative overflow-hidden rounded-3xl border border-ink/15 bg-white shadow-card dark:border-mint-500/25 dark:bg-white/[0.03] dark:shadow-none dark:bg-gradient-to-br dark:from-mint-500/15 dark:via-transparent dark:to-transparent`}
    >
      {/* 1 — header */}
      <div className="flex items-center gap-3 px-4 pt-4 sm:px-5">
        <img src="/favicon.png" alt="" className="h-10 w-10 shrink-0 rounded-xl" />
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-ink dark:text-white">
            Softlink Solutions
          </p>
          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
            Hargeisa, Somaliland · H372+8X
          </p>
        </div>
      </div>

      {/* 2 — map */}
      <div
        ref={mapBoxRef}
        role="region"
        aria-label="Location map"
        className={`relative mx-4 mb-4 mt-3 overflow-hidden rounded-2xl sm:mx-5 sm:mb-5 ${size === 'tablet' ? 'h-[360px]' : 'h-[300px]'}`}
      >
        {/* skeleton shimmer while loading */}
        {(!loaded || failed) && !expanded && (
          <div className="cmap-lite__shimmer absolute inset-0" aria-hidden="true" />
        )}
        {near && !failed && boxReady && mapFrame()}

        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/90 px-6 text-center backdrop-blur-sm dark:bg-[#0A1F33]/90">
            <MapPin className="h-7 w-7 text-mint-500" aria-hidden="true" />
            <p className="text-sm font-semibold text-ink dark:text-white">{company.location}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              The map couldn't load — check your connection.
            </p>
            <button
              type="button"
              onClick={retryMap}
              className="btn-primary !px-4 !py-2 !text-xs"
            >
              Try again
            </button>
          </div>
        )}

        {/* controls — expand button only */}
        {near && !failed && (
          <button
            ref={expandBtnRef}
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expand map to full screen"
            className="absolute right-2 top-2 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-ink/10 bg-white/85 text-ink shadow-sm backdrop-blur-sm transition-all hover:bg-white active:scale-95 dark:border-white/15 dark:bg-[#0A1F33]/85 dark:text-slate-200 dark:hover:bg-[#0A1F33]"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        {/* transparent cover — page scrolls freely until unlocked */}
        {near && !failed && !explore && (
          <button
            type="button"
            onClick={unlock}
            className="cmap-lite__explore-btn absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center gap-2 bg-gradient-to-b from-transparent via-transparent to-ink/[0.04] transition-colors hover:via-ink/[0.02] dark:to-white/[0.04]"
            aria-label="Tap to explore the interactive map"
          >
            <span className="rounded-full bg-mint-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform active:scale-95">
              Tap to explore
            </span>
            <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Interactive map — page scrolls freely
            </span>
          </button>
        )}

        {explore && (
          <button
            ref={doneBtnRef}
            type="button"
            onClick={lock}
            className="absolute bottom-3 left-1/2 z-20 inline-flex min-h-[44px] -translate-x-1/2 items-center gap-1.5 rounded-full border border-ink/10 bg-white/90 px-4 py-2 text-[11px] font-semibold text-ink shadow-md backdrop-blur-sm transition-all hover:bg-white active:scale-95 dark:border-white/15 dark:bg-[#0A1F33]/90 dark:text-white dark:hover:bg-[#0A1F33]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Done
          </button>
        )}
      </div>

      {/* expanded full-screen map — portaled to body so framer-motion
          transforms on Reveal ancestors can't trap position:fixed */}
      {expanded &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex flex-col bg-[#06182B]">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <p className="font-display text-sm font-bold text-white">Softlink Solutions — Hargeisa</p>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setExpanded(false)
                requestAnimationFrame(() => expandBtnRef.current?.focus())
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 active:scale-95"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Close
            </button>
          </div>
          {near && !failed ? (
            mapFrame(true)
          ) : (
            <div className="flex flex-1 items-center justify-center px-6 text-center">
              <p className="text-sm text-slate-300">Map unavailable — check your connection.</p>
            </div>
          )}
        </div>,
          document.body
        )}
    </div>
  )
}
