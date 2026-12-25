import { useEffect, useRef } from 'react'

export function useScrollLock(locked: boolean) {
  const savedScrollYRef = useRef(0)

  useEffect(() => {
    if (locked) {
      // Save current scroll position
      savedScrollYRef.current = window.scrollY

      // Lock body scroll
      document.body.style.overflow = 'hidden'
      document.body.style.position = 'fixed'
      document.body.style.top = `-${savedScrollYRef.current}px`
      document.body.style.width = '100%'
    } else {
      // Restore body scroll
      document.body.style.overflow = ''
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''

      // Restore scroll position
      window.scrollTo(0, savedScrollYRef.current)
    }
  }, [locked])

  // Cleanup on unmount: restore scroll position if still locked
  useEffect(() => {
    return () => {
      if (document.body.style.position === 'fixed') {
        document.body.style.overflow = ''
        document.body.style.position = ''
        document.body.style.top = ''
        document.body.style.width = ''
        window.scrollTo(0, savedScrollYRef.current)
      }
    }
  }, [])
}
