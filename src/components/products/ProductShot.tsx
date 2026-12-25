import { useState } from 'react'
import type { Product } from '../../config/products'

/**
 * Renders a product screenshot inside whatever frame the parent provides.
 *
 * File convention (all optional — a branded placeholder shows when missing):
 *   public/images/products/{id}.webp        light-theme desktop shot
 *   public/images/products/{id}-dark.webp   dark-theme desktop shot
 *   public/images/products/{id}-mobile.webp phone shot (rendered separately)
 */
export function shotSrc(product: Product, variant: 'light' | 'dark' | 'mobile') {
  const suffix = variant === 'light' ? '' : `-${variant}`
  return `/images/products/${product.id}${suffix}.webp`
}

export function ProductShot({
  product,
  variant = 'desktop',
  className = '',
}: {
  product: Product
  variant?: 'desktop' | 'mobile'
  className?: string
}) {
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set())
  const markFailed = (src: string) =>
    setFailed((prev) => (prev.has(src) ? prev : new Set(prev).add(src)))

  const light = shotSrc(product, 'light')
  const dark = shotSrc(product, 'dark')
  const mobile = shotSrc(product, 'mobile')

  const lightOk = !failed.has(light)
  const darkOk = !failed.has(dark)
  // in dark mode prefer the dark shot, fall back to the light one
  const darkSrc = darkOk ? dark : light
  const showDark = darkOk || lightOk
  const mobileOk = variant === 'mobile' ? !failed.has(mobile) : true
  const src = variant === 'mobile' ? mobile : null

  return (
    <>
      {/* neutral branded placeholder — always beneath, revealed if shots missing */}
      <div className={`prod-placeholder${className ? ` ${className}` : ''}`} aria-hidden="true">
        <span className="prod-placeholder__icon">
          <img src="/main-icon.png" alt="" className="h-8 w-8" />
        </span>
        <span className="prod-placeholder__name">{product.name}</span>
      </div>

      {variant === 'mobile' ? (
        mobileOk && (
          <img
            src={src!}
            alt={`${product.name} mobile preview`}
            loading="lazy"
            decoding="async"
            onError={() => markFailed(mobile)}
          />
        )
      ) : (
        <>
          {lightOk && (
            <img
              src={light}
              alt={`${product.name} preview`}
              loading="lazy"
              decoding="async"
              className="dark:hidden"
              onError={() => markFailed(light)}
            />
          )}
          {showDark && (
            <img
              src={darkSrc}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="hidden dark:block"
              onError={() => markFailed(darkSrc)}
            />
          )}
        </>
      )}
    </>
  )
}
