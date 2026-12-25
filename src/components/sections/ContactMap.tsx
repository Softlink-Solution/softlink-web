import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LocateFixed, MapPin, Minus, Plus } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { company } from '../../config/company'
import { ContactMapLite } from './ContactMapLite'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'

type MapLibreMap = import('maplibre-gl').Map
type Status = 'idle' | 'loading' | 'ready' | 'error'

// MapLibre expects [longitude, latitude]
const PIN: [number, number] = [44.052438, 9.563312]
const COORDS_TEXT = '9.563312, 44.052438'
const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=9.563312,44.052438'
const STYLE_LIGHT = 'https://tiles.openfreemap.org/styles/liberty'
const STYLE_DARK = 'https://tiles.openfreemap.org/styles/dark'
const FINAL_ZOOM = 15

function currentTheme(): 'light' | 'dark' {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function CopyButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COORDS_TEXT)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <button type="button" onClick={copy} className={className}>
      {copied ? 'Copied' : 'Copy location'}
    </button>
  )
}

/** Lightweight card shown below 1024px and as the error fallback — no MapLibre. */
function StaticMapCard({ bare = false }: { bare?: boolean }) {
  const body = (
    <div className="flex flex-col items-center gap-3 px-6 py-8 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-500/10 text-mint-500 ring-1 ring-mint-500/20">
        <MapPin className="h-6 w-6" aria-hidden="true" />
      </span>
      <div>
        <p className="font-display font-bold text-ink dark:text-white">{company.location}</p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{COORDS_TEXT}</p>
      </div>
      <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary !px-4 !py-2 !text-xs"
        >
          Get directions
        </a>
        <CopyButton className="btn-ghost !px-4 !py-2 !text-xs" />
      </div>
    </div>
  )
  if (bare) return <div className="absolute inset-0 flex items-center justify-center overflow-y-auto">{body}</div>
  return (
    <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-white shadow-card dark:border-mint-500/25 dark:bg-white/[0.03] dark:shadow-none dark:bg-gradient-to-br dark:from-mint-500/15 dark:via-transparent dark:to-transparent">
      {body}
    </div>
  )
}

/** Last-resort boundary: a map failure can never blank the page. */
class ContactMapBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.error('Contact map failed to render:', error)
  }

  render() {
    return this.state.failed ? <StaticMapCard /> : this.props.children
  }
}

function LiveMapCard() {
  const reduce = usePrefersReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const mapEl = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const mountedRef = useRef(true)
  const [status, setStatus] = useState<Status>('idle')
  const [theme, setTheme] = useState<'light' | 'dark'>(currentTheme)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [])

  // Live theme switching — observe the attribute the theme toggle writes
  useEffect(() => {
    const root = document.documentElement
    const update = () => {
      if (mountedRef.current) setTheme(currentTheme())
    }
    const obs = new MutationObserver(update)
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] })
    return () => obs.disconnect()
  }, [])

  // Lazy-load maplibre + tiles only when the card nears the viewport
  useEffect(() => {
    const el = wrapRef.current
    if (!el || status !== 'idle') return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        void (async () => {
          if (!mountedRef.current) return
          setStatus('loading')
          try {
            if (!webglAvailable()) throw new Error('WebGL unavailable')
            const maplibregl = await import('maplibre-gl')
            if (!mountedRef.current || !mapEl.current) return
            maplibregl.setWorkerUrl(workerUrl)
            const map = new maplibregl.Map({
              container: mapEl.current,
              style: currentTheme() === 'dark' ? STYLE_DARK : STYLE_LIGHT,
              center: PIN,
              zoom: 10.5,
              minZoom: 3,
              maxZoom: 18,
              scrollZoom: false,
              keyboard: false,
              cooperativeGestures: true,
            })
            mapRef.current = map

            const pin = document.createElement('div')
            pin.className = 'cmap-pin'
            pin.innerHTML =
              '<span class="cmap-pin__ring" aria-hidden="true"></span>' +
              '<span class="cmap-pin__dot"><img src="/favicon.svg" alt="" /></span>'
            new maplibregl.Marker({ element: pin, anchor: 'bottom' })
              .setLngLat(PIN)
              .addTo(map)

            let loaded = false
            map.once('error', () => {
              if (loaded || !mountedRef.current) return
              loaded = true
              map.remove()
              mapRef.current = null
              setStatus('error')
            })
            map.on('load', () => {
              if (!mountedRef.current) return
              loaded = true
              setStatus('ready')
              ScrollTrigger.refresh()
              const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
              if (reduced) {
                map.jumpTo({ center: PIN, zoom: FINAL_ZOOM })
                pin.classList.add('is-dropped')
              } else {
                window.setTimeout(() => {
                  if (mapRef.current !== map) return
                  try {
                    map.flyTo({ center: PIN, zoom: FINAL_ZOOM, duration: 2000, curve: 1.5, essential: true })
                    map.once('moveend', () => {
                      if (mapRef.current === map) pin.classList.add('is-dropped')
                    })
                  } catch {
                    pin.classList.add('is-dropped')
                  }
                }, 400)
              }
            })
          } catch (err) {
            console.error('Contact map failed to load:', err)
            if (mountedRef.current) setStatus('error')
          }
        })()
      },
      { rootMargin: '300px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [status])

  // Follow the theme toggle with a live style swap
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    try {
      map.setStyle(theme === 'dark' ? STYLE_DARK : STYLE_LIGHT)
    } catch {
      /* map mid-teardown */
    }
  }, [theme])

  const recenter = () => {
    const map = mapRef.current
    if (!map) return
    const opts = { center: PIN, zoom: FINAL_ZOOM }
    try {
      if (reduce) map.jumpTo(opts)
      else map.flyTo({ ...opts, duration: 900 })
    } catch {
      /* map mid-teardown */
    }
  }

  return (
    <div className="glow-border relative overflow-hidden rounded-3xl border border-ink/15 bg-white shadow-card dark:border-mint-500/25 dark:bg-white/[0.03] dark:shadow-none dark:bg-gradient-to-br dark:from-mint-500/15 dark:via-transparent dark:to-transparent motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1">
      <div ref={wrapRef} className="relative h-[260px] sm:h-[300px] lg:h-[320px]">
        <div ref={mapEl} className="absolute inset-0" />

        {status !== 'ready' && status !== 'error' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-mint-500/10 via-transparent to-blue-600/10">
            <MapPin className="h-7 w-7 text-mint-500" aria-hidden="true" />
            <p className="text-sm font-semibold text-ink dark:text-white">{company.location}</p>
          </div>
        )}

        {status === 'error' && <StaticMapCard bare />}

        {status === 'ready' && (
          <>
            <div className="pointer-events-none absolute left-3 right-3 top-3 sm:right-auto sm:w-72">
              <div className="pointer-events-auto rounded-2xl border border-white/25 bg-white/70 px-4 py-3 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-[#0A1F33]/70">
                <p className="font-display text-sm font-bold text-ink dark:text-white">Softlink Solutions</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{company.location}</p>
                <a
                  href={company.phoneHref}
                  className="mt-0.5 inline-block text-xs font-semibold text-mint-600 transition-colors hover:text-mint-500 dark:text-mint-400"
                >
                  {company.phone}
                </a>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !px-3 !py-1.5 !text-[11px]"
                  >
                    Get directions
                  </a>
                  <CopyButton className="btn-ghost !border-white/30 !px-3 !py-1.5 !text-[11px] dark:!border-white/15" />
                </div>
              </div>
            </div>

            <div className="absolute right-3 top-3 flex flex-col gap-1.5">
              <button type="button" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()} className="cmap-ctrl">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()} className="cmap-ctrl">
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Recenter map" onClick={recenter} className="cmap-ctrl">
                <LocateFixed className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export function ContactMap() {
  // MapLibre only loads at desktop widths; below 1024px a static card is shown
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  return (
    <Reveal delay={0.1} className="mt-6">
      <ContactMapBoundary>
        {isDesktop ? <LiveMapCard /> : <ContactMapLite size="tablet" />}
      </ContactMapBoundary>
    </Reveal>
  )
}
