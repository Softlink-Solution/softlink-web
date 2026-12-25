import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={theme === 'dark'}
      className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-600 hover:shadow-glow active:scale-90 dark:border-white/15 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400 ${className}`}
    >
      <Sun className="h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
      <Moon className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true" />
    </button>
  )
}
