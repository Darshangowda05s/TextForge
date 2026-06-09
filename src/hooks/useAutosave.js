import { useEffect, useRef } from 'react'
import { AUTOSAVE_DELAY } from '../utils/constants'

export function useAutosave(activeId, content, onSave) {
  const timerRef = useRef(null)

  useEffect(() => {
    if (!activeId) return
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => onSave(activeId), AUTOSAVE_DELAY)
    return () => clearTimeout(timerRef.current)
  }, [activeId, content])
}
