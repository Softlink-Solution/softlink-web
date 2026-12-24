/** Shared accent class map for mobile cards — unified mint brand accent. */
export type MobileAccent =
  | 'emerald'
  | 'sky'
  | 'violet'
  | 'amber'
  | 'rose'
  | 'cyan'
  | 'orange'
  | 'teal'

const MINT = {
  chip: 'bg-mint-50 text-mint-700 ring-mint-500/20 dark:bg-mint-500/10 dark:text-mint-300',
  icon: 'from-mint-400/30 to-mint-500/5 text-mint-600 ring-mint-500/25 dark:text-mint-400',
  text: 'text-mint-600 dark:text-mint-400',
  bar: 'from-mint-400 to-mint-600',
  glow: 'rgba(32,190,140,0.14)',
}

export const ACCENTS: Record<MobileAccent, typeof MINT> = {
  emerald: MINT,
  teal: MINT,
  sky: MINT,
  violet: MINT,
  amber: MINT,
  rose: MINT,
  cyan: MINT,
  orange: MINT,
}
