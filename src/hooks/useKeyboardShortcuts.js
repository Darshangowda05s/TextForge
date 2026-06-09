import { useEffect } from 'react'

export function useKeyboardShortcuts(handlers) {
  useEffect(() => {
    const handler = (e) => {
      const ctrl = e.ctrlKey || e.metaKey
      if (ctrl && e.key === 's')           { e.preventDefault(); handlers.save?.() }
      if (ctrl && e.key === 'n' && !e.shiftKey) { e.preventDefault(); handlers.newFile?.() }
      if (ctrl && e.key === 'o')           { e.preventDefault(); handlers.open?.() }
      if (ctrl && e.key === 'f')           { e.preventDefault(); handlers.find?.() }
      if (ctrl && e.key === 'k')           { e.preventDefault(); handlers.cmdPalette?.() }
      if (ctrl && e.key === '\\')          { e.preventDefault(); handlers.split?.() }
      if (e.key === 'F11')                 { e.preventDefault(); handlers.focus?.() }
      if (e.key === 'Escape')              { handlers.escape?.() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handlers])
}
