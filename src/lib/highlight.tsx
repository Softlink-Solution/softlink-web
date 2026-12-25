import type { ReactNode } from 'react'

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Highlights every case-insensitive occurrence of `query` inside `text`. */
export function highlightMatch(text: string, query: string): ReactNode {
  const q = query.trim()
  if (!q) return text
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, 'gi'))
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="faq-mark">
        {part}
      </mark>
    ) : (
      part
    )
  )
}
